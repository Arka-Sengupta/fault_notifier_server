const { db } = require('../config/firebase');

exports.saveFaultEvent = async (deviceId, status, timestamp) => {
  const faultRef = db.collection('faults').doc(deviceId);
  await faultRef.set({
    events: admin.firestore.FieldValue.arrayUnion({ status, timestamp, notified: true })
  }, { merge: true });
};

exports.getFaultHistory = async (deviceId) => {
  const faultRef = db.collection('faults').doc(deviceId);
  const doc = await faultRef.get();
  return doc.exists ? doc.data().events || [] : [];
};

exports.saveUserToken = async (userId, role, fcmToken) => {
  const userRef = db.collection('users').doc(userId);
  await userRef.set({ role, fcmToken }, { merge: true });
};

exports.getUserTokensByRole = async (role) => {
  const users = await db.collection('users').where('role', '==', role).get();
  return users.docs.map(doc => doc.data().fcmToken);
};
