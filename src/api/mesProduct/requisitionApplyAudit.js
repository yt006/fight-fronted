import request from '@/utils/request'

// 查询领料单列表
export function listRequisitionApplyAudit(query) {
  return request({
    url: '/mesProduct/requisitionApplyAudit/list',
    method: 'get',
    params: query
  })
}

// 查询领料单详细
export function getRequisitionApplyAudit(id) {
  return request({
    url: '/mesProduct/requisitionApplyAudit/' + id,
    method: 'get'
  })
}

// 新增领料单
export function addRequisitionApplyAudit(data) {
  return request({
    url: '/mesProduct/requisitionApplyAudit',
    method: 'post',
    data: data
  })
}

// 修改领料单
export function updateRequisitionApplyAudit(data) {
  return request({
    url: '/mesProduct/requisitionApplyAudit',
    method: 'put',
    data: data
  })
}

// 删除领料单
export function delRequisitionApplyAudit(id) {
  return request({
    url: '/mesProduct/requisitionApplyAudit/' + id,
    method: 'delete'
  })
}

// 导出领料单
export function exportRequisitionApplyAudit(query) {
  return request({
    url: '/mesProduct/requisitionApplyAudit/export',
    method: 'get',
    params: query
  })
}