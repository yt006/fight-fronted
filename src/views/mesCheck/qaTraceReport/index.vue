<template>
	<div>
		<el-form :model="queryParams"  label-width="68px">
			<el-form-item label="流水号" prop="serialNo">
				<el-input v-model="queryParams.serialNo" placeholder="请输入流水号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="完工单号" prop="productFinishNo">
				<el-input v-model="queryParams.productFinishNo" placeholder="请输入完工单号" clearable
					@keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="计划编号" prop="productPlanNo">
				<el-input v-model="queryParams.productPlanNo" placeholder="请输入计划编号" clearable @keyup.enter="handleQuery"
					style="width: 180px" />
			</el-form-item>
			<el-form-item label="作业名称" prop="productJobName">
				<el-input v-model="queryParams.productJobName" placeholder="请输入作业名称" clearable
					@keyup.enter="handleQuery" style="width: 180px" />
			</el-form-item>
			<el-form-item label="产品名称" prop="productName">
				<el-input v-model="queryParams.productName" placeholder="请输入产品名称" clearable @keyup.enter="handleQuery"
					style="width: 180px" />
			</el-form-item>
			<el-form-item label="检验批次" prop="materialBatchNo">
				<el-input v-model="queryParams.materialBatchNo" placeholder="请输入检验批次" clearable
					@keyup.enter="handleQuery" style="width: 180px" />
			</el-form-item>
			<el-form-item label="生产日期" style="width: 308px">
				<el-date-picker v-model="dateRangeProductDate" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="检验项" prop="checkItemName">
				<el-input v-model="queryParams.checkItemName" placeholder="请输入检验项" clearable @keyup.enter="handleQuery"
					style="width: 180px" />
			</el-form-item>
			<el-form-item label="检验结果" prop="checkResult">
				<el-select v-model="queryParams.checkResult" placeholder="请选择检验结果" clearable>
					<el-option v-for="dict in mes_check_result" :key="dict.value" :label="dict.label"
						:value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table v-loading="loading" :data="tableData" >
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="编号" align="center" prop="id" />
			<el-table-column label="流水号" align="center" prop="serialNo" />
			<el-table-column label="计划编号" align="center" prop="productPlanNo" />
			<el-table-column label="完工单号" align="center" prop="productFinishNo" />
			<el-table-column label="作业名称" align="center" prop="productJobName" />
			<el-table-column label="产线名称" align="center" prop="productLineName" />
			<el-table-column label="检验批次" align="center" prop="materialBatchNo" />
			<el-table-column label="产品名称" align="center" prop="productName" />
			<el-table-column label="生产日期" align="center" prop="productDate" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.productDate, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="检验项" align="center" prop="checkItemName" />
			<el-table-column label="生产数量" align="center" prop="productQuantity" />
			<el-table-column label="抽检数量" align="center" prop="checkQuantity" />
			<el-table-column label="检验结果" align="center" prop="checkResult">
				<template #default="scope">
					<dict-tag :options="mes_check_result" :value="scope.row.checkResult" />
				</template>
			</el-table-column>
			<el-table-column label="检验人" align="center" prop="checkUser" />
			<el-table-column label="检验时间" align="center" prop="checkDate" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.checkDate, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
		</el-table>
		<pagination 
		v-show="total > 0" 
		:total="total" 
		v-model:page="queryParams.pageNum"
		v-model:limit="queryParams.pageSize" 
		@pagination="getList" /> <!-- :total传条总数 -->
	</div>
</template>


<script setup>
	import {listProductCheck} from "@/api/mesCheck/productCheck"
	import { ref } from "vue"
	const tableData = ref([]) 
	const loading = ref(false) 
	const dateRangeProductDate = ref([]) 
	const total = ref(0)
	const {
		proxy
	} = getCurrentInstance();
	const ids = ref([])
	const { mes_check_result } = proxy.useDict('mes_check_result')
	const queryParams = ref({
		pageNum:1, //分页，初始页码1
		pageSize:10, //每一页存10条数据
		equipmentName:null, //查询设备名称
		params:{} //过滤日期
	})
	function handleSelectionChange(selection) {
	    ids.value = selection.map(item => item.id)
	}
	function getList(){
		loading.value=true
		queryParams.value.params={}
		if(dateRangeProductDate.value.length){
			queryParams.value.params.beginProductDate = dateRangeProductDate.value[0] //开始日期
			queryParams.value.params.endProductDate = dateRangeProductDate.value[1] //结束日期
		}
		else{
			
		}
		listProductCheck(queryParams.value).then(res=>{
			tableData.value=res.rows
			loading.value=false  //关闭加载
			total.value = res.total  //总条数
		})
	}
	//搜索
	function handleQuery(){
		queryParams.value.pageNum=1
		getList()
	}
	//重置
	function resetQuery(){
		queryParams.value.productFinishNo=null
		queryParams.value.productPlanNo=null
		queryParams.value.productJobName=null
		queryParams.value.materialBatchNo=null
		queryParams.value.checkItemName=null
		queryParams.value.params={}  //清空上次日期条件日期
		dateRangeProductDate.value=[] //日期
		handleQuery()
	}
	getList()
</script>


<style scoped lang="scss">

</style>