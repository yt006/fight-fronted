import request from '@/utils/request'

// 查询入库申请列表
export function listInWhApplyAudit(query) {
  return request({
    url: '/wmsApply/inWhApplyAudit/list',
    method: 'get',
    params: query
  })
}

// 查询入库申请详细
export function getInWhApplyAudit(id) {
  return request({
    url: '/wmsApply/inWhApplyAudit/' + id,
    method: 'get'
  })
}

// 新增入库申请
export function addInWhApplyAudit(data) {
  return request({
    url: '/wmsApply/inWhApplyAudit',
    method: 'post',
    data: data
  })
}

// 修改入库申请
export function updateInWhApplyAudit(data) {
  return request({
    url: '/wmsApply/inWhApplyAudit',
    method: 'put',
    data: data
  })
}

// 删除入库申请
export function delInWhApplyAudit(id) {
  return request({
    url: '/wmsApply/inWhApplyAudit/' + id,
    method: 'delete'
  })
}

// 导出入库申请
export function exportInWhApplyAudit(query) {
  return request({
    url: '/wmsApply/inWhApplyAudit/export',
    method: 'get',
    params: query
  })
}