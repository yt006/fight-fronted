import request from '@/utils/request'

// 查询销售合同列表
export function listContractAudit(query) {
  return request({
    url: '/sale/contractAudit/list',
    method: 'get',
    params: query
  })
}

// 查询销售合同详细
export function getContractAudit(id) {
  return request({
    url: '/sale/contractAudit/' + id,
    method: 'get'
  })
}

// 新增销售合同
export function addContractAudit(data) {
  return request({
    url: '/sale/contractAudit',
    method: 'post',
    data: data
  })
}

// 修改销售合同
export function updateContractAudit(data) {
  return request({
    url: '/sale/contractAudit',
    method: 'put',
    data: data
  })
}

// 删除销售合同
export function delContractAudit(id) {
  return request({
    url: '/sale/contractAudit/' + id,
    method: 'delete'
  })
}

// 导出销售合同
export function exportContractAudit(query) {
  return request({
    url: '/sale/contractAudit/export',
    method: 'get',
    params: query
  })
}