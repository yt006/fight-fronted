<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
			<el-form-item label="订单编号" prop="orderNo">
				<el-input v-model="queryParams.orderNo" placeholder="请输入订单编号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="客户名称" prop="customerId">
				<el-select v-model="queryParams.customerId" placeholder="请选择客户名称" clearable>
					<el-option v-for="c in customerOptions" :key="c.id" :label="c.name" :value="c.id"/>
				</el-select>
			</el-form-item>

			<el-form-item label="交货日期" style="width: 308px">
				<el-date-picker v-model="daterangeDeliveryDate" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="签订日期" style="width: 308px">
				<el-date-picker v-model="daterangeSignDate" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="申请人" prop="applyUser">
				<el-select v-model="queryParams.applyUser" placeholder="请选择申请人" clearable>
					<el-option v-for="u in userOptions" :key="u.userId" :label="u.nickName" :value="u.userId" />
				</el-select>
			</el-form-item>

			<el-form-item label="申请时间" style="width: 308px">
				<el-date-picker v-model="daterangeApplyTime" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="申请状态" prop="applyStatus">
				<el-select v-model="queryParams.applyStatus" placeholder="请选择申请状态" clearable>
					<el-option v-for="dict in apply_status" :key="dict.value" :label="dict.label" :value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="审核人" prop="auditUser">
				<el-select v-model="queryParams.auditUser" placeholder="请选择审核人" clearable>
					<el-option v-for="u in userOptions" :key="u.userId" :label="u.nickName" :value="u.userId" />
				</el-select>
			</el-form-item>

			<el-form-item label="审核时间" style="width: 308px">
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
					v-hasPermi="['sale:contractAudit:add']">新增
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate"
					v-hasPermi="['sale:contractAudit:edit']">修改
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete"
					v-hasPermi="['sale:contractAudit:remove']">删除
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="warning" plain icon="Download" @click="handleExport"
					v-hasPermi="['sale:contractAudit:export']">导出
				</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>

		<el-table v-loading="loading" :data="contractAuditList" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="编号" align="center" prop="id" />
			<el-table-column label="合同编号" align="center" prop="contractNo" />
			<el-table-column label="订单编号" align="center" prop="orderNo" />
			<el-table-column label="业务员" align="center" prop="workStaff" />
			<el-table-column label="客户名称" align="center" prop="customerName" />
			<el-table-column label="交货日期" align="center" prop="deliveryDate" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.deliveryDate, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="送货方式" align="center" prop="deliveryType" />
			<el-table-column label="合同金额" align="center" prop="contractAmount" />
			<el-table-column label="签订日期" align="center" prop="signDate" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.signDate, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="申请人" align="center" prop="applyUserName" />
			<el-table-column label="申请时间" align="center" prop="applyTime" width="180">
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
			<el-table-column label="审核时间" align="center" prop="auditTime" width="180">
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
						v-hasPermi="['sale:contractAudit:edit']">详情
					</el-button>
					<!-- <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
						v-hasPermi="['sale:contractAudit:remove']">删除
					</el-button> -->
				</template>
			</el-table-column>
		</el-table>

		<pagination v-show="total>0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<!-- 添加或修改销售合同对话框 -->
		<el-dialog :title="title" v-model="open" width="1000px" append-to-body>
			<el-form ref="contractAuditRef" :model="form" :rules="rules" label-width="80px">
				<el-form-item label="合同编号" prop="contractNo">
					<el-input v-model="form.contractNo" placeholder="请输入合同编号" disabled/>
				</el-form-item>
				<el-form-item label="订单编号" prop="orderNo">
					<el-input v-model="form.orderNo" placeholder="请输入订单编号" disabled/>
				</el-form-item>
				<el-form-item label="业务员" prop="workStaff">
					<el-input v-model="form.workStaff" placeholder="请输入业务员" disabled/>
				</el-form-item>
				<el-form-item label="交货日期" prop="deliveryDate">
					<el-date-picker clearable v-model="form.deliveryDate" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择交货日期" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="送货方式" prop="deliveryType">
					<el-input v-model="form.deliveryType" placeholder="请输入送货方式" disabled/>
				</el-form-item>
				<el-form-item label="合同金额" prop="contractAmount">
					<el-input v-model="form.contractAmount" placeholder="请输入合同金额" disabled/>
				</el-form-item>
				<el-form-item label="签订日期" prop="signDate">
					<el-date-picker clearable v-model="form.signDate" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择签订日期" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="申请人" prop="applyUserName">
					<el-input v-model="form.applyUserName" placeholder="请输入申请人" disabled/>
				</el-form-item>
				<el-form-item label="申请时间" prop="applyTime">
					<el-date-picker clearable v-model="form.applyTime" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择申请时间" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="申请状态" prop="applyStatus">
					<el-select v-model="form.applyStatus" placeholder="请选择申请状态" disabled>
						<el-option v-for="dict in apply_status" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="审核人" prop="auditUserName">
					<el-input v-model="form.auditUserName" placeholder="请输入审核人" disabled/>
				</el-form-item>
				<el-form-item label="审核时间" prop="auditTime">
					<el-date-picker clearable v-model="form.auditTime" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择审核时间" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="审核状态" prop="auditStatus">
					<el-select v-model="form.auditStatus" placeholder="请选择审核状态" disabled>
						<el-option v-for="dict in audit_status" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="审核意见" prop="auditComment">
					<el-input v-model="form.auditComment" placeholder="请输入审核意见" />
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button type="primary" @click="handleAudit(1)">通过</el-button>
					<el-button type="danger" @click="handleAudit(0)">驳回</el-button>
					<el-button @click="cancel">取 消</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup name="ContractAudit">
	import {
		listContractAudit,
		getContractAudit,
		delContractAudit,
		addContractAudit,
		updateContractAudit,
		exportContractAudit
	} from "@/api/sale/contractAudit";
	import {
		ElMessageBox
	} from 'element-plus'
	import { listCustomer } from "../../../api/sale/customer";
	import {listUser} from"@/api/system/user"
	const {
		proxy
	} = getCurrentInstance();
	const {
		apply_status
	} = proxy.useDict('apply_status')
	const {
		audit_status
	} = proxy.useDict('audit_status')
	const contractAuditList = ref([]);
	const open = ref(false);
	const loading = ref(true);
	const showSearch = ref(true);
	const ids = ref([]);
	const single = ref(true);
	const multiple = ref(true);
	const total = ref(0);
	const title = ref("");
	const daterangeDeliveryDate = ref([]);
	const daterangeSignDate = ref([]);
	const daterangeApplyTime = ref([]);
	const daterangeAuditTime = ref([]);
	const data = reactive({
		form: {},
		queryParams: {
			pageNum: 1,
			pageSize: 10,
			orderNo: null,
			customerId: null,
			deliveryDate: null,
			signDate: null,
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
	const customerOptions=ref([])
	const userOptions=ref([])
	/** 查询销售合同列表 */
	function getList() {
		loading.value = true;
		queryParams.value.params = {};
		if (null != daterangeDeliveryDate && '' != daterangeDeliveryDate) {
			queryParams.value.params["beginDeliveryDate"] = daterangeDeliveryDate.value[0];
			queryParams.value.params["endDeliveryDate"] = daterangeDeliveryDate.value[1];
		}
		if (null != daterangeSignDate && '' != daterangeSignDate) {
			queryParams.value.params["beginSignDate"] = daterangeSignDate.value[0];
			queryParams.value.params["endSignDate"] = daterangeSignDate.value[1];
		}
		if (null != daterangeApplyTime && '' != daterangeApplyTime) {
			queryParams.value.params["beginApplyTime"] = daterangeApplyTime.value[0];
			queryParams.value.params["endApplyTime"] = daterangeApplyTime.value[1];
		}
		if (null != daterangeAuditTime && '' != daterangeAuditTime) {
			queryParams.value.params["beginAuditTime"] = daterangeAuditTime.value[0];
			queryParams.value.params["endAuditTime"] = daterangeAuditTime.value[1];
		}
		listContractAudit(queryParams.value).then(response => {
			contractAuditList.value = response.rows;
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
			contractNo: null,
			orderId: null,
			orderNo: null,
			workStaff: null,
			customerId: null,
			deliveryDate: null,
			address: null,
			contact: null,
			contactTel: null,
			deliveryType: null,
			contractAmount: null,
			signDate: null,
			applyUser: null,
			applyTime: null,
			applyStatus: null,
			auditUser: null,
			auditTime: null,
			auditStatus: null,
			auditComment: null,
			remark: null,
			deliveryFlag: null
		};
		proxy.resetForm("contractAuditRef");
	}

	/** 搜索按钮操作 */
	function handleQuery() {
		queryParams.value.pageNum = 1;
		getList();
	}

	/** 重置按钮操作 */
	function resetQuery() {
		daterangeDeliveryDate.value = [];
		daterangeSignDate.value = [];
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
		title.value = "添加销售合同";
	}

	/** 修改按钮操作 */
	function handleUpdate(row) {
		reset();
		const _id = row.id || ids.value
		getContractAudit(_id).then(response => {
			form.value = response.data;
			open.value = true;
			title.value = "修改销售合同";
		});
	}

	function submitForm() {
		proxy.$refs["contractAuditRef"].validate(valid => {
			if (valid) {
				if (form.value.id != null) {
					updateContractAudit(form.value).then(response => {
						proxy.$modal.msgSuccess("修改成功");
						open.value = false;
						getList();
					});
				} else {
					addContractAudit(form.value).then(response => {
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
		proxy.$modal.confirm('是否确认删除销售合同编号为"' + _ids + '"的数据项？').then(function() {
			return delContractAudit(_ids);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}

	/** 导出按钮操作 */
	function handleExport() {
		ElMessageBox.confirm('是否确认导出所有销售合同数据项?', "警告", {
			confirmButtonText: "确定",
			cancelButtonText: "取消",
			type: "warning"
		}).then(function() {
			return exportContractAudit(val).then(res => {
				proxy.download(res.msg);
			});
		})
	}
	//客户下拉搜索
	function getCustomerOption(){
		listCustomer().then(res=>{
			customerOptions.value=res.rows
		})
	}
	//申请人审核人下拉选
	function getUserOption(){
		listUser().then(res=>{
			userOptions.value=res.rows
		})
	}
	//通过驳回
	function handleAudit(res){
		form.value.auditStatus=res
		updateContractAudit(form.value).then(()=>{
			open.value=false
			getList()
		})
		
	}
	getList();
	getCustomerOption()
	getUserOption()
</script>