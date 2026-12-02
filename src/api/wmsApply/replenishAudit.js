import request from '@/utils/request'

// 查询补货申请列表
export function listReplenishAudit(query) {
  return request({
    url: '/wmsApply/replenishAudit/list',
    method: 'get',
    params: query
  })
}

// 查询补货申请详细
export function getReplenishAudit(id) {
  return request({
    url: '/wmsApply/replenishAudit/' + id,
    method: 'get'
  })
}

// 新增补货申请
export function addReplenishAudit(data) {
  return request({
    url: '/wmsApply/replenishAudit',
    method: 'post',
    data: data
  })
}

// 修改补货申请
export function updateReplenishAudit(data) {
  return request({
    url: '/wmsApply/replenishAudit',
    method: 'put',
    data: data
  })
}

// 删除补货申请
export function delReplenishAudit(id) {
  return request({
    url: '/wmsApply/replenishAudit/' + id,
    method: 'delete'
  })
}

// 导出补货申请
export function exportReplenishAudit(query) {
  return request({
    url: '/wmsApply/replenishAudit/export',
    method: 'get',
    params: query
  })
}