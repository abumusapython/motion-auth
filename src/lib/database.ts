export interface UserAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  createdAt: number;
}

const DB_NAME = "motion-auth-db";
const DB_VERSION = 3;
const STORE_NAME = "users";

let databasePromise: Promise<IDBDatabase> | null = null;

export function getDatabase(): Promise<IDBDatabase> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Database is only available in the browser."),
    );
  }

  if (databasePromise) return databasePromise;

  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      const transaction = request.transaction;

      if (!transaction) {
        databasePromise = null;
        reject(new Error("Database upgrade transaction unavailable."));
        return;
      }

      let store: IDBObjectStore;

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        store = database.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });
      } else {
        store = transaction.objectStore(STORE_NAME);
      }

      if (!store.indexNames.contains("email")) {
        store.createIndex("email", "email", {
          unique: true,
        });
      }
    };

    request.onsuccess = () => {
      const database = request.result;

      database.onversionchange = () => {
        database.close();
        databasePromise = null;
      };

      resolve(database);
    };

    request.onerror = () => {
      databasePromise = null;
      reject(request.error ?? new Error("Could not open database."));
    };

    request.onblocked = () => {
      databasePromise = null;
      reject(new Error("Database upgrade is blocked by another tab."));
    };
  });

  return databasePromise;
}

export async function addUser(user: UserAccount): Promise<void> {
  const database = await getDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const request = transaction.objectStore(STORE_NAME).add(user);

    request.onsuccess = () => resolve();

    request.onerror = () => reject(request.error);

    transaction.onabort = () => {
      reject(transaction.error ?? new Error("Could not save user."));
    };
  });
}

export async function getUserByEmail(
  email: string,
): Promise<UserAccount | null> {
  const database = await getDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readonly");

    const request = transaction
      .objectStore(STORE_NAME)
      .index("email")
      .get(email.toLowerCase().trim());

    request.onsuccess = () => resolve(request.result ?? null);

    request.onerror = () => reject(request.error);
  });
}

export async function getUserById(id: string): Promise<UserAccount | null> {
  const database = await getDatabase();

  return new Promise((resolve, reject) => {
    const request = database
      .transaction(STORE_NAME, "readonly")
      .objectStore(STORE_NAME)
      .get(id);

    request.onsuccess = () => resolve(request.result ?? null);

    request.onerror = () => reject(request.error);
  });
}
