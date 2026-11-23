<template>
	<div class="box">
		<el-form :model="queryParams" label-width="100px">
			<el-form-item label="设备名称">
				<el-input 
					v-model="queryParams.equipmentName"
					placeholder="请输入查询的设备名称"
					clearable
					@keyup.enter="handleQuery"
					style="width: 180px"/>  <!-- clearable:一键清空，@keyup.enter="handleQuery":回车搜索 -->
			</el-form-item>
			<el-form-item label="生产日期" class="date-range">
				<el-date-picker 
					v-model="dateRange"
					type="daterange"
					value-format="YYYY-MM-DD"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"/>
			</el-form-item>
			<el-form-item style="display: block">
			  <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
			  <el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableData" v-loading="loading">
			<el-table-column label="设备名称" align="center" prop="equipmentName" />
			<el-table-column label="已产数量" align="center" prop="productQuantity" />
			<el-table-column label="单位耗电量" align="center" prop="powerConsume" />
			<el-table-column label="总耗电量" align="center" prop="totalPowerConsume" />
			<el-table-column label="单位碳排放" align="center" prop="carbonEmission" />
			<el-table-column label="总碳排放" align="center" prop="totalCarbonEmission" />
		</el-table>
		<pagination
		  v-show="total > 0"
		  :total="total"  
		  v-model:page="queryParams.pageNum"
		  v-model:limit="queryParams.pageSize"
		  @pagination="getList"/> <!-- :total传条总数 -->
	</div>
</template>

<script setup>
	import {equipmentList} from "@/api/carbonReport/equipmentPowerReport"
	const tableData = ref([]) //显示表格数据，开始为空数组
	const loading = ref(false) //加载中开关，true显示，false不显示
	const dateRange = ref([]) //选中日期区间
	const total = ref(0)   // 总条数，初始 0
	const queryParams = ref({
		pageNum:1, //分页，初始页码1
		pageSize:10, //每一页存10条数据
		equipmentName:null, //查询设备名称
		params:{} //过滤日期
	})
	//查列表
	function getList(){
		loading.value=true //加载中
		
		queryParams.value.params={}  //清空上次日期条件日期
		if(dateRange.value.length){
			queryParams.value.params.beginProductDate = dateRange.value[0] //开始日期
			queryParams.value.params.endProductDate = dateRange.value[1] //结束日期
		}
		else{
			
		}
		equipmentList(queryParams.value).then(res=>{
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
		queryParams.value.equipmentName=null //设备名称
		queryParams.value.params={}  //清空上次日期条件日期
		dateRange.value=[] //日期
		handleQuery()
	}
	getList()
</script>

<style scoped lang="scss">
	.box{
		margin: 10px;
	}
	.date-range {
	  width: 320px;
	}
</style>
