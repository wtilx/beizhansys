import request from '@/utils/request';

// 律所团队人员介绍接口模块
export const teamMemberApi = {
  // 获取团队成员详情
  getTeamMemberDetail: (id) => {
    return request.get('/api/front/teamMember/detail', { params: { id } });
  },

  // 删除团队成员
  deleteTeamMember: (id) => {
    return request.delete('/api/front/teamMember/delete', { params: { id } });
  },

  // 获取团队成员信息
  getTeamMemberInfo: (id) => {
    return request.get('/api/front/teamMember/info', { params: { id } });
  },

  // 获取团队成员列表
  getTeamMemberList: (params = {}) => {
    return request.get('/api/front/teamMember/list', { params });
  },

  // 保存团队成员
  saveTeamMember: (data) => {
    return request.post('/api/front/teamMember/save', data);
  },

  // 搜索团队成员
  searchTeamMember: (params = {}) => {
    return request.get('/api/front/teamMember/search', { params });
  },

  // 更新团队成员
  updateTeamMember: (data) => {
    return request.put('/api/front/teamMember/update', data);
  }
};

// 成功案例管理接口模块
export const successCaseApi = {
  // 批量删除成功案例
  batchDeleteSuccessCase: (data) => {
    return request.post('/api/front/successCase/batch-delete', data);
  },

  // 创建成功案例
  createSuccessCase: (data) => {
    return request.post('/api/front/successCase/create', data);
  },

  // 删除成功案例
  deleteSuccessCase: (id) => {
    return request.delete(`/api/front/successCase/delete/${id}`);
  },

  // 获取前台成功案例列表
  getFrontSuccessCaseList: (params = {}) => {
    return request.get('/api/front/successCase/front-list', { params });
  },

  // 获取成功案例详情
  getSuccessCaseInfo: (id) => {
    return request.get(`/api/front/successCase/info/${id}`);
  },

  // 获取成功案例列表
  getSuccessCaseList: (params = {}) => {
    return request.get('/api/front/successCase/list', { params });
  },

  // 更新成功案例
  updateSuccessCase: (data) => {
    return request.put('/api/front/successCase/update', data);
  },

  // 更新成功案例状态
  updateSuccessCaseStatus: (data) => {
    return request.put('/api/front/successCase/update-status', data);
  }
};

// 客户评价接口模块
export const customerReviewApi = {
  // 删除客户评价
  deleteCustomerReview: (id) => {
    return request.delete('/api/front/customerReview/delete', { params: { id } });
  },

  // 获取客户评价详情
  getCustomerReviewDetail: (id) => {
    return request.get('/api/front/customerReview/detail', { params: { id } });
  },

  // 获取客户评价信息
  getCustomerReviewInfo: (id) => {
    return request.get('/api/front/customerReview/info', { params: { id } });
  },

  // 获取客户评价列表
  getCustomerReviewList: (params = {}) => {
    return request.get('/api/front/customerReview/list', { params });
  },

  // 按星级获取客户评价列表
  getCustomerReviewListByStar: (params = {}) => {
    return request.get('/api/front/customerReview/list-by-star', { params });
  },

  // 保存客户评价
  saveCustomerReview: (data) => {
    return request.post('/api/front/customerReview/save', data);
  },

  // 搜索客户评价
  searchCustomerReview: (params = {}) => {
    return request.get('/api/front/customerReview/search', { params });
  },

  // 获取客户评价统计数据
  getCustomerReviewStatistics: () => {
    return request.get('/api/front/customerReview/statistics');
  },

  // 更新客户评价
  updateCustomerReview: (data) => {
    return request.put('/api/front/customerReview/update', data);
  }
};

export default {
  teamMemberApi,
  successCaseApi,
  customerReviewApi
};