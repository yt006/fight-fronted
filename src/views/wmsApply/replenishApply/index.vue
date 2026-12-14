<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
			<el-form-item label="单据号" prop="serialNo">
				<el-input v-model="queryParams.serialNo" placeholder="请输入单据号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="状态" prop="status">
				<el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
					<el-option v-for="dict in wms_replenish_status_one" :key="dict.value" :label="dict.label"
						:value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="申请人" prop="applyUserName">
				<el-input v-model="queryParams.applyUserName" placeholder="请输入申请人" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="申请日期" style="width: 308px">
				<el-date-picker v-model="daterangeApplyTime" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="申请状态" prop="applyStatus">
				<el-select v-model="queryParams.applyStatus" placeholder="请选择申请状态" clearable>
					<el-option v-for="dict in apply_status" :key="dict.value" :label="dict.label" :value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="审核人" prop="auditUserName">
				<el-input v-model="queryParams.auditUserName" placeholder="请输入审核人" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="审核日期" style="width: 308px">
				<el-date-picker v-model="daterangeAuditTime" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="审核状态" prop="auditStatus">
				<el-select v-model="queryParams.auditStatus" placeholder="请选择审核状态" clearable>
					<el-option v-for="dict in audit_status" :key="dict.value" :label="dict.label" :value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button type="primary" plain icon="Plus" @click="handleAdd"
					v-hasPermi="['wmsApply:replenishApply:add']">新增
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate"
					v-hasPermi="['wmsApply:replenishApply:edit']">修改
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete"
					v-hasPermi="['wmsApply:replenishApply:remove']">删除
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="warning" plain icon="Download" @click="handleExport"
					v-hasPermi="['wmsApply:replenishApply:export']">导出
				</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>

		<el-table v-loading="loading" :data="replenishApplyList" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="编号" align="center" prop="id" />
			<el-table-column label="单据号" align="center" prop="serialNo" />
			<el-table-column label="状态" align="center" prop="status">
				<template #default="scope">
					<dict-tag :options="wms_replenish_status_one" :value="scope.row.status" />
				</template>
			</el-table-column>
			<el-table-column label="申请人" align="center" prop="applyUserName" />
			<el-table-column label="申请日期" align="center" prop="applyTime" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="申请状态" align="center" prop="applyStatus">
				<template #default="scope">
					<dict-tag :options="apply_status" :value="scope.row.applyStatus" />
				</template>
			</el-table-column>
			<el-table-column label="审核人" align="center" prop="auditUserName" />
			<el-table-column label="审核日期" align="center" prop="auditTime" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.auditTime, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="审核状态" align="center" prop="auditStatus">
				<template #default="scope">
					<dict-tag :options="audit_status" :value="scope.row.auditStatus" />
				</template>
			</el-table-column>
			<el-table-column label="操作" align="center" class-name="small-padding fixed-width">
				<template #default="scope">
					<el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
						v-hasPermi="['wmsApply:replenishApply:edit']" >修改
					</el-button>
					<el-button link type="primary" icon="Plus" @click="handleOn(scope.row)"
						v-hasPermi="['wmsApply:replenishApply:edit']" v-if="scope.row.applyStatus == '2' && scope.row.auditStatus == '1' && scope.row.status == '1'">生成采购申请
					</el-button>
					<el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
						v-hasPermi="['wmsApply:replenishApply:remove']" v-if="scope.row.applyStatus == '0' || (scope.row.applyStatus == '2' && scope.row.auditStatus == '0')">删除
					</el-button>
				</template>
			</el-table-column>
		</el-table>

		<pagination v-show="total>0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<!-- 添加或修改补货申请对话框 -->
		<el-dialog :title="title" v-model="open" width="1000px" append-to-body>
			<el-form ref="replenishApplyRef" :model="form" :rules="rules" label-width="80px">
				<el-form-item label="单据号" prop="serialNo">
					<el-input v-model="form.serialNo" placeholder="请输入单据号" disabled/>
				</el-form-item>
				<el-form-item label="状态" prop="status">
					<el-select v-model="form.status" placeholder="请选择状态" disabled>
						<el-option v-for="dict in wms_replenish_status_one" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="申请人" prop="applyUserName">
					<el-input v-model="form.applyUser" placeholder="请输入申请人" disabled/>
				</el-form-item>
				<el-form-item label="申请日期" prop="applyTime">
					<el-date-picker clearable v-model="form.applyTime" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择申请日期" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="申请状态" prop="applyStatus">
					<el-select v-model="form.applyStatus" placeholder="请选择申请状态" disabled>
						<el-option v-for="dict in apply_status" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="审核人" prop="auditUserName">
					<el-input v-model="form.auditUser" placeholder="请输入审核人" disabled/>
				</el-form-item>
				<el-form-item label="审核日期" prop="auditTime">
					<el-date-picker clearable v-model="form.auditTime" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择审核日期" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="审核状态" prop="auditStatus">
					<el-select v-model="form.auditStatus" placeholder="请选择审核状态" disabled>
						<el-option v-for="dict in audit_status" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="备注" prop="remark">
					<el-input v-model="form.remark" placeholder="请输入备注" :disabled="isReadonly"/>
				</el-form-item>
				<el-divider content-position="center">补货申请明细信息</el-divider>
				<el-row :gutter="10" class="mb8">
					<el-col :span="1.5">
						<el-button type="primary" icon="Plus" @click="handleAddWmsReplenishApplyDetail">添加</el-button>
					</el-col>
					<el-col :span="1.5">
						<el-button type="danger" icon="Delete"
							@click="handleDeleteWmsReplenishApplyDetail">删除</el-button>
					</el-col>
				</el-row>
				<el-table :data="wmsReplenishApplyDetailList" :row-class-name="rowWmsReplenishApplyDetailIndex"
					@selection-change="handleWmsReplenishApplyDetailSelectionChange" ref="wmsReplenishApplyDetail">
					<el-table-column type="selection" width="50" align="center" />
					<el-table-column label="序号" align="center" prop="index" width="50" />
					<!-- <el-table-column label="物料档案编号" prop="materialId" width="150">
						<template #default="scope">
							<el-input v-model="scope.row.materialId" placeholder="请输入物料档案编号" />
						</template>
					</el-table-column> -->
					<el-table-column label="物料" prop="materialName" width="150">
						<template #default="scope">
							<el-select v-model="scope.row.materialId" placeholder="请选择物料名称" >
									<el-option v-for="m in materialOpen" :key="m.id" :label="m.name" :value="m.id"></el-option>
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="补货数量" prop="quantity" width="150">
						<template #default="scope">
							<el-input v-model="scope.row.quantity" placeholder="请输入补货数量" />
						</template>
					</el-table-column>
					<!-- <el-table-column label="仓库编号" prop="warehouseId" width="150">
						<template #default="scope">
							<el-input v-model="scope.row.warehouseId" placeholder="请输入仓库编号" />
						</template>
					</el-table-column>
					<el-table-column label="库区编号" prop="whRegionId" width="150">
						<template #default="scope">
							<el-input v-model="scope.row.whRegionId" placeholder="请输入库区编号" />
						</template>
					</el-table-column>
					<el-table-column label="库位编号" prop="whLocationId" width="150">
						<template #default="scope">
							<el-input v-model="scope.row.whLocationId" placeholder="请输入库位编号" />
						</template>
					</el-table-column> -->
					<el-table-column label="备注" prop="detailRemark" width="150">
						<template #default="scope">
							<el-input v-model="scope.row.detailRemark" placeholder="请输入备注" />
						</template>
					</el-table-column>
				</el-table>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<!-- <el-button type="primary" @click="submitForm">确 定</el-button> -->
					<el-button type="primary" @click="submitForm" v-if="!isReadonly">保存</el-button>
					<el-button type="primary" @click="submitApply" v-if="!isReadonly">提交</el-button>
					<el-button @click="cancel">取 消</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup name="ReplenishApply">
	import {
		listReplenishApply,
		getReplenishApply,
		delReplenishApply,
		addReplenishApply,
		updateReplenishApply,
		exportReplenishApply
	} from "@/api/wmsApply/replenishApply";
	import {
		ElMessageBox
	} from 'element-plus'
	import {listMaterialInfo} from"@/api/material/materialInfo"
import { getMaterialInfo } from "../../../api/material/materialInfo";
	const {
		proxy
	} = getCurrentInstance();
	const wms_replenish_status_one=[
		{
			value:'1',
			label:'未采购'
		},
		{
			value:'2',
			label:'采购中'
		},
		{
			value:'3',
			label:'已入库'
		}
	]
	
	const {
		apply_status
	} = proxy.useDict('apply_status')
	const {
		audit_status
	} = proxy.useDict('audit_status')
	const replenishApplyList = ref([]);
	const wmsReplenishApplyDetailList = ref([]);
	const open = ref(false);
	const loading = ref(true);
	const showSearch = ref(true);
	const ids = ref([]);
	const checkedWmsReplenishApplyDetail = ref([]);
	const single = ref(true);
	const multiple = ref(true);
	const total = ref(0);
	const title = ref("");
	const daterangeApplyTime = ref([]);
	const daterangeAuditTime = ref([]);
	const data = reactive({
		form: {},
		queryParams: {
			pageNum: 1,
			pageSize: 10,
			serialNo: null,
			status: null,
			applyUser: null,
			applyTime: null,
			applyStatus: null,
			auditUser: null,
			auditTime: null,
			auditStatus: null,
		},
		rules: {}
	});

	const {
		queryParams,
		form,
		rules
	} = toRefs(data);
	const isReadonly=ref(false)
	/** 查询补货申请列表 */
	function getList() {
		loading.value = true;
		queryParams.value.params = {};
		if (null != daterangeApplyTime && '' != daterangeApplyTime) {
			queryParams.value.params["beginApplyTime"] = daterangeApplyTime.value[0];
			queryParams.value.params["endApplyTime"] = daterangeApplyTime.value[1];
		}
		if (null != daterangeAuditTime && '' != daterangeAuditTime) {
			queryParams.value.params["beginAuditTime"] = daterangeAuditTime.value[0];
			queryParams.value.params["endAuditTime"] = daterangeAuditTime.value[1];
		}
		listReplenishApply(queryParams.value).then(response => {
			replenishApplyList.value = response.rows;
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
			status: null,
			applyUser: null,
			applyTime: null,
			applyStatus: null,
			auditUser: null,
			auditTime: null,
			auditStatus: null,
			auditComment: null,
			remark: null,
			purchaseApplyFlag: null
		};
		wmsReplenishApplyDetailList.value = [];
		proxy.resetForm("replenishApplyRef");
	}

	/** 搜索按钮操作 */
	function handleQuery() {
		queryParams.value.pageNum = 1;
		getList();
	}

	/** 重置按钮操作 */
	function resetQuery() {
		daterangeApplyTime.value = [];
		daterangeAuditTime.value = [];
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
		isReadonly.value=false
		title.value = "添加补货申请";
	}

	/** 修改按钮操作 */
	function handleUpdate(row) {
		reset();
		const _id = row.id || ids.value
		isReadonly.value=!(row.applyStatus==0||(row.applyStatus==2&&row.auditStatus==0))
		getReplenishApply(_id).then(response => {
			form.value = response.data;
			wmsReplenishApplyDetailList.value = response.data.wmsReplenishApplyDetailList;
			open.value = true;
			title.value = "修改补货申请";
		});
	}

	function submitForm() {
		proxy.$refs["replenishApplyRef"].validate(valid => {
			if (valid) {
				form.value.applyStatus=0  //保存——>未提交
				form.value.wmsReplenishApplyDetailList = wmsReplenishApplyDetailList.value;
				if (form.value.id != null) {
					updateReplenishApply(form.value).then(response => {
						proxy.$modal.msgSuccess("保存成功");
						open.value = false;
						getList();
					});
				} else {
					addReplenishApply(form.value).then(response => {
						proxy.$modal.msgSuccess("新增成功");
						open.value = false;
						getList();
					});
				}
			}
		});
	}
	function submitApply() {
		proxy.$refs["replenishApplyRef"].validate(valid => {
			if (valid) {
				form.value.applyStatus=1
				form.value.wmsReplenishApplyDetailList = wmsReplenishApplyDetailList.value;
				if (form.value.id != null) {
					updateReplenishApply(form.value).then(response => {
						proxy.$modal.msgSuccess("提交成功");
						open.value = false;
						getList();
					});
				} else {
					addReplenishApply(form.value).then(response => {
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
		proxy.$modal.confirm('是否确认删除补货申请编号为"' + _ids + '"的数据项？').then(function() {
			return delReplenishApply(_ids);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}
	
	

	function handleOn(row) {
		const _ids = row.id || ids.value;
			proxy.$modal.confirm('是否确认生成采购申请清单').then(function() {
				return delReplenishApply(_ids);
			}).then(() => {
				getList();
				proxy.$modal.msgSuccess("删除成功");
			}).catch(() => {});
		}

	/** 补货申请明细序号 */
	function rowWmsReplenishApplyDetailIndex({
		row,
		rowIndex
	}) {
		row.index = rowIndex + 1;
	}

	/** 补货申请明细添加按钮操作 */
	function handleAddWmsReplenishApplyDetail() {
		let obj = {};
		obj.materialId = "";
		obj.quantity = "";
		obj.warehouseId = "";
		obj.whRegionId = "";
		obj.whLocationId = "";
		obj.detailRemark = "";
		wmsReplenishApplyDetailList.value.push(obj);
	}

	/** 补货申请明细删除按钮操作 */
	function handleDeleteWmsReplenishApplyDetail() {
		if (checkedWmsReplenishApplyDetail.value.length == 0) {
			proxy.$modal.msgError("请先选择要删除的补货申请明细数据");
		} else {
			const wmsReplenishApplyDetails = wmsReplenishApplyDetailList.value;
			const checkedWmsReplenishApplyDetails = checkedWmsReplenishApplyDetail.value;
			wmsReplenishApplyDetailList.value = wmsReplenishApplyDetails.filter(function(item) {
				return checkedWmsReplenishApplyDetails.indexOf(item.index) == -1
			});
		}
	}

	/** 复选框选中数据 */
	function handleWmsReplenishApplyDetailSelectionChange(selection) {
		checkedWmsReplenishApplyDetail.value = selection.map(item => item.index)
	}

	/** 导出按钮操作 */
	function handleExport() {
		ElMessageBox.confirm('是否确认导出所有补货申请数据项?', "警告", {
			confirmButtonText: "确定",
			cancelButtonText: "取消",
			type: "warning"
		}).then(function() {
			return exportReplenishApply(val).then(res => {
				proxy.download(res.msg);
			});
		})
	}
	//物料选择
	const materialOpen = ref([])
	function getMaterialOpen(){
		listMaterialInfo().then(res=>{
			materialOpen.value=res.rows
		})
	}
	
	getList();
	getMaterialOpen()
</script>