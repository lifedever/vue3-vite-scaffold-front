const CardType = {
  TravelCard: {
    id: 'TravelCard',
    title: '旅行卡',
  },
  SurpriseCard: {
    id: 'SurpriseCard',
    title: '畅游卡',
  },
  MysteriousCard: {
    id: 'MysteriousCard',
    title: '惊喜卡',
  },
};

const UserType = {
  Purchased: {
    id: 'Purchased',
    title: '已购买',
  },
  NotPurchased: {
    id: 'NotPurchased',
    title: '未购买',
  },
};

const LotteryTimesSource = {
  ADMIN_GRANT: {
    id: 'ADMIN_GRANT',
    title: '管理员赠送',
  },
  DAILY_CHECK_IN: {
    id: 'DAILY_CHECK_IN',
    title: '签到',
  },
  PURCHASE: {
    id: 'PURCHASE',
    title: '购买商品',
  },
  INVITE_FRIEND: {
    id: 'INVITE_FRIEND',
    title: '邀请好友',
  },
  WATCH_VIDEO: {
    id: 'WATCH_VIDEO',
    title: '观看视频',
  },
};

const QuestionOptionType = {
  XingDong: {
    id: 'XingDong',
    title: '行动力',
  },
  GongQing: {
    id: 'GongQing',
    title: '共情力',
  },
  XuHang: {
    id: 'XuHang',
    title: '续航力',
  },
};

const QuestionAnswerLotteryType = {
  Physical: {
    id: 'Physical',
    title: '实物奖励',
  },
  Coupons: {
    id: 'Coupons',
    title: '优惠券奖励',
  },
  Invite: {
    id: 'Invite',
    title: '邀请好友奖励',
  },
};

const QuestionAnswerLotteryRuler = {
  XingDong: {
    id: 'XingDong',
    title: '行动力',
  },
  GongQing: {
    id: 'GongQing',
    title: '共情力',
  },
  XuHang: {
    id: 'XuHang',
    title: '续航力',
  },
  XingDong_XuHang: {
    id: 'XingDong_XuHang',
    title: '行动力 = 续航力',
  },
  XingDong_GongQing: {
    id: 'XingDong_GongQing',
    title: '行动力 = 共情力',
  },
  GongQing_XuHang: {
    id: 'GongQing_XuHang',
    title: '共情力 = 续航力',
  },
};

const DrawStatus = {
  Won: {
    id: 'Won',
    title: '已中奖',
  },
  NotWin: {
    id: 'NotWin',
    title: '未中奖',
  },
  Failed: {
    id: 'Failed',
    title: '抽奖失败',
  },
};
export {
  CardType,
  UserType,
  LotteryTimesSource,
  QuestionOptionType,
  QuestionAnswerLotteryType,
  QuestionAnswerLotteryRuler,
  DrawStatus,
};
