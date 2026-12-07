import request from'@/utils/request'
export function listOrder(query){
	return request({
		url:'/sale/orderAudit/list',
		method:'get',
		params:query
	})
}