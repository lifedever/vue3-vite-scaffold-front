/**
 * 校验手机号
 */
export const checkMobile = value => {
  return /^1[3-9]\d{9}$/.test(value);
};

/**
 * 校验邮箱
 */
export const checkMail = value => {
  return /^[0-9a-zA-Z_.-]+[@][0-9a-zA-Z_.-]+([.][a-zA-Z]+){1,2}$/.test(value);
};

