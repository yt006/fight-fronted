<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
			<el-form-item label="单据号" prop="serialNo">
				<el-input v-model="queryParams.serialNo" placeholder="请输入单据号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="物料" prop="materialId">
				<el-select v-model="queryParams.materialId" placeholder="请输入物料" clearable @keyup.enter="handleQuery" >
						<el-option v-for="m in materialNameSelect" :key="m.id" :value="m.id" :label="m.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="仓库" prop="warehouseId">
				<el-select v-model="queryParams.warehouseId" placeholder="请输入仓库" clearable @keyup.enter="handleQuery" >
						<el-option v-for="w in whNameSelect" :key="w.id" :label="w.name" :value="w.id"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="库区" prop="whRegionId">
				<el-select v-model="queryParams.whRegionId" placeholder="请输入库区" clearable @keyup.enter="handleQuery">
						<el-option v-for="r in whRegionNameSelect" :key="r.id" :label="r.name" :value="r.id"></el-option>
				</el-select>	
			</el-form-item>
			<el-form-item label="库位" prop="whLocationId">
				<el-select v-model="queryParams.whLocationId" placeholder="请输入库位" clearable @keyup.enter="handleQuery" >
						<el-option v-for="l in whLocationNameSelect" :key="l.id" :label="l.name" :value="l.id"></el-option>
				</el-select>	
			</el-form-item>
			<el-form-item label="批号" prop="batchNo">
				<el-input v-model="queryParams.batchNo" placeholder="请输入批号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="盘点类型" prop="checkType">
				<el-select v-model="queryParams.checkType" placeholder="请选择盘点类型" clearable>
					<el-option v-for="dict in wms_check_type" :key="dict.value" :label="dict.label"
						:value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="库存月份" prop="stockMonth">
				<el-input v-model="queryParams.stockMonth" placeholder="请输入库存月份" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="盘点日期" style="width: 308px">
				<el-date-picker v-model="daterangeCheckDate" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="负责人" prop="checkUser">
				<el-input v-model="queryParams.checkUserName" placeholder="请输入负责人" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button type="primary" plain icon="Plus" @click="handleAdd"
					v-hasPermi="['warehouse:warehouseCheck:add']">新增
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate"
					v-hasPermi="['warehouse:warehouseCheck:edit']">修改
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete"
					v-hasPermi="['warehouse:warehouseCheck:remove']">删除
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="warning" plain icon="Download" @click="handleExport"
					v-hasPermi="['warehouse:warehouseCheck:export']">导出
				</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>

		<el-table v-loading="loading" :data="warehouseCheckList" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="编号" align="center" prop="id" />
			<el-table-column label="单据号" align="center" prop="serialNo" />
			<el-table-column label="物料" align="center" prop="materialName" />
			<el-table-column label="仓库" align="center" prop="warehouseName" />
			<el-table-column label="库区" align="center" prop="whRegionName" />
			<el-table-column label="库位" align="center" prop="whLocationName" />
			<el-table-column label="批号" align="center" prop="batchNo" />
			<el-table-column label="盘点类型" align="center" prop="checkType">
				<template #default="scope">
					<dict-tag :options="wms_check_type" :value="scope.row.checkType" />
				</template>
			</el-table-column>
			<el-table-column label="库存月份" align="center" prop="stockMonth" />
			<el-table-column label="盘点日期" align="center" prop="checkDate" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.checkDate, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="负责人" align="center" prop="checkUserName" />
			<el-table-column label="现库存" align="center" prop="inventory" />
			<el-table-column label="实际库存" align="center" prop="actualInventory" />
			<el-table-column label="原因" align="center" prop="reason" />
			<el-table-column label="操作" align="center" class-name="small-padding fixed-width">
				<template #default="scope">
					<el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
						v-hasPermi="['warehouse:warehouseCheck:edit']">修改
					</el-button>
					<el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
						v-hasPermi="['warehouse:warehouseCheck:remove']">删除
					</el-button>
				</template>
			</el-table-column>
		</el-table>

		<pagination v-show="total>0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<!-- 添加或修改盘点单对话框 -->
		<el-dialog :title="title" v-model="open" width="1000px" append-to-body>
			<el-form ref="warehouseCheckRef" :model="form" :rules="rules" label-width="80px">
				<el-form-item label="物料" prop="materialName">
					<el-input v-model="form.materialName" placeholder="请输入物料名称" >
						<template #append>
							<el-button @click="handlematerialSelect">选择</el-button>
						</template>
					</el-input>
				</el-form-item>
				<el-form-item label="库存月份" prop="stockMonth">
					<el-input v-model="form.stockMonth" placeholder="请输入库存月份" />
				</el-form-item>
				<el-form-item label="盘点日期" prop="checkDate">
					<el-date-picker clearable v-model="form.checkDate" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择盘点日期">
					</el-date-picker>
				</el-form-item>
				<el-form-item label="负责人" prop="checkUserName">
					<el-input v-model="form.checkUserName" placeholder="请输入负责人" />
				</el-form-item>
				<el-form-item label="实际库存" prop="actualInventory">
					<el-input v-model="form.actualInventory" placeholder="请输入实际库存" />
				</el-form-item>
				<el-form-item label="原因" prop="reason">
					<el-input v-model="form.reason" placeholder="请输入原因" />
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="submitForm">确 定</el-button>
					<el-button @click="cancel">取 消</el-button>
				</div>
			</template>
		</el-dialog>
		<MaterialInventorySelect 
			:open="MaterialInventorySelectOpen"
			@onCancel="handlematerialCancel"
			@onSelected="handleMaterialSelected"
		/>
	</div>
</template>

<script setup name="WarehouseCheck">
import {
		listWarehouseCheck,
		getWarehouseCheck,
		delWarehouseCheck,
		addWarehouseCheck,
		updateWarehouseCheck,
		exportWarehouseCheck
	} from "@/api/warehouse/warehouseCheck";
	import {
		ElMessageBox
	} from 'element-plus'
	import MaterialInventorySelect from"@/components/Material/MaterialInventorySelect"
	import {listMaterialInfo} from"@/api/material/materialInfo"
	import {listWarehouseInfo} from"@/api/warehouse/warehouseInfo"
	import {listWarehouseRegion} from"@/api/warehouse/warehouseRegion"
	import {listWarehouseLocation} from"@/api/warehouse/warehouseLocation"
import { ref } from "vue";
	const {
		proxy
	} = getCurrentInstance();
	const {
		wms_check_type
	} = proxy.useDict('wms_check_type')
	const warehouseCheckList = ref([]);
	const open = ref(false);
	const loading = ref(true);
	const showSearch = ref(true);
	const ids = ref([]);
	const single = ref(true);
	const multiple = ref(true);
	const total = ref(0);
	const title = ref("");
	const daterangeCheckDate = ref([]);
	const data = reactive({
		form: {},
		queryParams: {
			pageNum: 1,
			pageSize: 10,
			serialNo: null,
			materialId: null,
			warehouseId: null,
			whRegionId: null,
			whLocationId: null,
			batchNo: null,
			checkType: null,
			stockMonth: null,
			checkDate: null,
			checkUser: null,
		},
		rules: {
			stockMonth: [{
				required: true,
				message: "库存月份不能为空",
				trigger: "blur"
			}],
			actualInventory: [{
				required: true,
				message: "实际库存不能为空",
				trigger: "blur"
			}],
			materialName:[{
				required:true,
				message:"物料不能为空",
				trigger:"blur"
			}]
		}
	});

	const {
		queryParams,
		form,
		rules
	} = toRefs(data);

	/** 查询盘点单列表 */
	function getList() {
		loading.value = true;
		queryParams.value.params = {};
		if (null != daterangeCheckDate && '' != daterangeCheckDate) {
			queryParams.value.params["beginCheckDate"] = daterangeCheckDate.value[0];
			queryParams.value.params["endCheckDate"] = daterangeCheckDate.value[1];
		}
		listWarehouseCheck(queryParams.value).then(response => {
			warehouseCheckList.value = response.rows;
			total.value = response.total;
			loading.value = false;
		});
	}

	// 取消按钮
	function cancel() {
		open.value = false;
		reset();
	}

	// 表单重置
	function reset() {
		form.value = {
			id: null,
			serialNo: null,
			materialId: null,
			warehouseId: null,
			whRegionId: null,
			whLocationId: null,
			batchNo: null,
			checkType: null,
			stockMonth: null,
			checkDate: null,
			checkUser: null,
			inventory: null,
			actualInventory: null,
			reason: null
		};
		proxy.resetForm("warehouseCheckRef");
	}

	/** 搜索按钮操作 */
	function handleQuery() {
		queryParams.value.pageNum = 1;
		getList();
	}

	/** 重置按钮操作 */
	function resetQuery() {
		daterangeCheckDate.value = [];
		proxy.resetForm("queryRef");
		handleQuery();
	}

	// 多选框选中数据
	function handleSelectionChange(selection) {
		ids.value = selection.map(item => item.id);
		single.value = selection.length != 1;
		multiple.value = !selection.length;
	}

	/** 新增按钮操作 */
	function handleAdd() {
		reset();
		open.value = true;
		title.value = "添加盘点单";
	}

	/** 修改按钮操作 */
	function handleUpdate(row) {
		reset();
		const _id = row.id || ids.value
		getWarehouseCheck(_id).then(response => {
			form.value = response.data;
			open.value = true;
			title.value = "修改盘点单";
		});
	}

	function submitForm() {
		proxy.$refs["warehouseCheckRef"].validate(valid => {
			if (valid) {
				if (form.value.id != null) {
					updateWarehouseCheck(form.value).then(response => {
						proxy.$modal.msgSuccess("修改成功");
						open.value = false;
						getList();
					});
				} else {
					addWarehouseCheck(form.value).then(response => {
						proxy.$modal.msgSuccess("新增成功");
						open.value = false;
						getList();
					});
				}
			}
		});
	}

	/** 删除按钮操作 */
	function handleDelete(row) {
		const _ids = row.id || ids.value;
		proxy.$modal.confirm('是否确认删除盘点单编号为"' + _ids + '"的数据项？').then(function() {
			return delWarehouseCheck(_ids);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}

	/** 导出按钮操作 */
	function handleExport() {
		ElMessageBox.confirm('是否确认导出所有盘点单数据项?', "警告", {
			confirmButtonText: "确定",
			cancelButtonText: "取消",
			type: "warning"
		}).then(function() {
			return exportWarehouseCheck(val).then(res => {
				proxy.download(res.msg);
			});
		})
	}
	const MaterialInventorySelectOpen=ref(false)
	function handlematerialSelect(){
		MaterialInventorySelectOpen.value=true
	}
	function handlematerialCancel(){
		MaterialInventorySelectOpen.value=false
	}
	function handleMaterialSelected(list){
		if(list&&list.length>0){
			const row=list[0]
			console.log(row)
			form.value.materialId=row.materialId
			form.value.materialName=row.materialName
			form.value.warehouseId=row.whId
			form.value.warehouseName=row.whName
			form.value.whRegionId=row.whRegionId
			form.value.whRegionName=row.whRegionName
			form.value.whLocationId=row.whLocationId
			form.value.whLocationName=row.whLocationName
			form.value.batchNo=row.batchNo
			form.value.inventory=row.inventory
		}
		MaterialInventorySelectOpen.value=false
	}
	
	const materialNameSelect = ref([])
	function getMaterialSelect(){
		listMaterialInfo().then(res=>{
			materialNameSelect.value=res.rows
		})
	}
	const whNameSelect = ref([])
	function getWhNameSelect(){
		listWarehouseInfo().then(res=>{
			whNameSelect.value=res.rows
		})
	}
	const whRegionNameSelect = ref([])
	function getWhRegionNameSelect(){
		listWarehouseRegion().then(res=>{
			whRegionNameSelect.value=res.rows
		})
	}
	const whLocationNameSelect = ref([])
	function getWhLocationSelect(){
		listWarehouseLocation().then(res=>{
			whLocationNameSelect.value=res.rows
		})
	}
	getMaterialSelect()
	getWhNameSelect()
	getWhRegionNameSelect()
	getWhLocationSelect()
	getList();
</script>