import request from "@/utils/request"

export function equipmentList(query){
	return request({
		url:'/carbonReport/equipmentPowerReport/list',
		method:'get',
		params:query
	})
}
