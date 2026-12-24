// Public Firebase user identifier, not a credential. Firestore rules independently enforce writes.
export const OFFICE_OWNER_UID = '6diI20K493adj4QjSvBGb30fRpg1';
export const isOfficeOwner = user => !!user && user.uid === OFFICE_OWNER_UID;
