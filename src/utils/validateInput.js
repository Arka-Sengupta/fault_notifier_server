exports.validateFaultInput = (data) => {
  return (
    typeof data.deviceId === 'string' &&
    typeof data.status === 'string' &&
    typeof data.timestamp === 'string'
  );
};

exports.validateTokenInput = (data) => {
  return (
    typeof data.userId === 'string' &&
    typeof data.role === 'string' &&
    typeof data.fcmToken === 'string'
  );
};
