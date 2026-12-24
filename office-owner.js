// Public Firebase user identifier, not a credential. Firestore rules independently enforce writes.
export const OFFICE_OWNER_UID = 'RqXjVXNtInRy4MxbIfvA78SBIuK2';
export const isOfficeOwner = user => !!user && user.uid === OFFICE_OWNER_UID;
