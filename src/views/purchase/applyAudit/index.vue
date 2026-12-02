<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
			<el-form-item label="申请单号" prop="applyNo">
				<el-input v-model="queryParams.applyNo" placeholder="请输入申请单号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="申请类型" prop="applyType">
				<el-select v-model="queryParams.applyType" placeholder="请选择申请类型" clearable>
					<el-option v-for="dict in purchase_apply_type" :key="dict.value" :label="dict.label"
						:value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="计划单号" prop="planNum">
				<el-input v-model="queryParams.planNum" placeholder="请输入计划单号" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="补货单号" prop="replenishNo">
				<el-input v-model="queryParams.replenishNo" placeholder="请输入补货单号" clearable
					@keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="申请人" prop="applyUserName">
				<el-select v-model="queryParams.applyUserName" placeholder="请选择申请人" clearable>
					<el-option v-for="u in userOptions" :key="u.userId" :label="u.nickName" :value="u.userId" />
				</el-select>
			</el-form-item>

			<el-form-item label="申请日期" style="width: 308px">
				<el-date-picker v-model="daterangeApplyTime" value-format="YYYY-MM-DD" type="daterange"
					range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item label="申请状态 " prop="applyStatus">
				<el-select v-model="queryParams.applyStatus" placeholder="请选择申请状态 " clearable>
					<el-option v-for="dict in apply_status" :key="dict.value" :label="dict.label" :value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="审核人" prop="auditUserName">
				<el-select v-model="queryParams.auditUserName" placeholder="请选择审核人" clearable>
					<el-option v-for="u in userOptions" :key="u.userId" :label="u.nickName" :value="u.userId" />
				</el-select>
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
					v-hasPermi="['purchase:applyAudit:add']">新增
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate"
					v-hasPermi="['purchase:applyAudit:edit']">修改
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete"
					v-hasPermi="['purchase:applyAudit:remove']">删除
				</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="warning" plain icon="Download" @click="handleExport"
					v-hasPermi="['purchase:applyAudit:export']">导出
				</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>

		<el-table v-loading="loading" :data="applyAuditList" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="编号" align="center" prop="id" />
			<el-table-column label="申请单号" align="center" prop="applyNo" />
			<el-table-column label="申请类型" align="center" prop="applyType">

				<template #default="scope">
					<dict-tag :options="purchase_apply_type" :value="scope.row.applyType" />
				</template>
			</el-table-column>
			<el-table-column label="计划单号" align="center" prop="planNum" />
			<el-table-column label="补货单号" align="center" prop="replenishNo" />
			<el-table-column label="申请人" align="center" prop="applyUserName" />
			<el-table-column label="申请日期" align="center" prop="applyTime" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d}') }}</span>
				</template>
			</el-table-column>
			<el-table-column label="申请状态 " align="center" prop="applyStatus">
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
						v-hasPermi="['purchase:applyAudit:edit']">详情
					</el-button>
					<!-- <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
						v-hasPermi="['purchase:applyAudit:remove']">删除
					</el-button> -->
				</template>
			</el-table-column>
		</el-table>

		<pagination v-show="total>0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<!-- 添加或修改采购申请对话框 -->
		<el-dialog :title="title" v-model="open" width="1000px" append-to-body>
			<el-form ref="applyAuditRef" :model="form" :rules="rules" label-width="80px">
				<el-form-item label="申请单号" prop="applyNo">
					<el-input v-model="form.applyNo" placeholder="请输入申请单号" disabled />
				</el-form-item>
				<el-form-item label="申请类型" prop="applyType">
					<el-select v-model="form.applyType" placeholder="请选择申请类型" disabled>
						<el-option v-for="dict in purchase_apply_type" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="补货单号" prop="replenishNo">
					<el-input v-model="form.replenishNo" placeholder="请输入补货单号" disabled />
				</el-form-item>
				<el-form-item label="申请人" prop="applyUserName">
					<el-input v-model="form.applyUserName" placeholder="请填写申请人" disabled />
						<!-- <el-option v-for="u in userOptions" :key="u.userId" :label="u.nickName" :value="u.userId" /> -->
				</el-form-item>
				<el-form-item label="申请日期" prop="applyTime">
					<el-date-picker clearable v-model="form.applyTime" type="date" value-format="YYYY-MM-DD"
						placeholder="请选择申请日期" disabled>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="申请状态 " prop="applyStatus">
					<el-select v-model="form.applyStatus" placeholder="请选择申请状态 " disabled>
						<el-option v-for="dict in apply_status" :key="dict.value" :label="dict.label"
							:value="dict.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="审核人" prop="auditUserName">
					<el-select v-model="form.auditUserName" placeholder="请选择审核人" disabled>
						<!-- <el-option v-for="u in userOptions" :key="u.userId" :label="u.nickName" :value="u.userId" /> -->
					</el-select>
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
				<el-form-item label="审核意见" prop="auditComment">
					<el-input v-model="form.auditComment" placeholder="请输入审核意见" />
				</el-form-item>
				<!-- <el-divider content-position="center">采购申请明细信息</el-divider>
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button type="primary" icon="Plus" @click="handleAddScmPurchaseApplyDetail">添加</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button type="danger" icon="Delete" @click="handleDeleteScmPurchaseApplyDetail">删除</el-button>
            </el-col>
          </el-row>
          <el-table :data="scmPurchaseApplyDetailList" :row-class-name="rowScmPurchaseApplyDetailIndex"
                    @selection-change="handleScmPurchaseApplyDetailSelectionChange" ref="scmPurchaseApplyDetail">
            <el-table-column type="selection" width="50" align="center"/>
            <el-table-column label="序号" align="center" prop="index" width="50"/>
                                                                                                                                                                                                                                                                    <el-table-column label="物料id" prop="materialId" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.materialId" placeholder="请输入物料id"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="单价" prop="price" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.price" placeholder="请输入单价"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="采购数量" prop="quantity" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.quantity" placeholder="请输入采购数量"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="需求数量" prop="requireQuantity" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.requireQuantity" placeholder="请输入需求数量"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="需求日期" prop="requireDate" width="240">
                      <template #default="scope">
                        <el-date-picker clearable
                                        v-model="scope.row.requireDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择需求日期">
                        </el-date-picker>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="备注" prop="detailRemark" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.detailRemark" placeholder="请输入备注"/>
                      </template>
                    </el-table-column>
                                          </el-table>-->
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<!-- <el-button type="primary" @click="submitForm">确 定</el-button> -->
					<el-button type="primary" @click="handleAudit(1)">通过</el-button>
					<el-button type="primary" @click="handleAudit(0)">驳回</el-button>
					<el-button @click="cancel">取 消</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup name="ApplyAudit">
	import {
		listApplyAudit,
		getApplyAudit,
		delApplyAudit,
		addApplyAudit,
		updateApplyAudit,
		exportApplyAudit
	} from "@/api/purchase/applyAudit";
	import {
		ElMessageBox
	} from 'element-plus'
	import {
		listUser
	} from "@/api/system/user"
	const {
		proxy
	} = getCurrentInstance();
	const {
		purchase_apply_type
	} = proxy.useDict('purchase_apply_type')
	const {
		apply_status
	} = proxy.useDict('apply_status')
	const {
		audit_status
	} = proxy.useDict('audit_status')
	const applyAuditList = ref([]);
	const scmPurchaseApplyDetailList = ref([]);
	const open = ref(false);
	const loading = ref(true);
	const showSearch = ref(true);
	const ids = ref([]);
	const checkedScmPurchaseApplyDetail = ref([]);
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
			applyNo: null,
			applyType: null,
			replenishNo: null,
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

	const userOptions = ref([]) //存下拉项的变量

	/** 查询采购申请列表 */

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
		listApplyAudit(queryParams.value).then(response => {
			applyAuditList.value = response.rows;
			total.value = response.total;
			loading.value = false;
		});
	}

	function handleAudit(res) {
		form.value.auditStatus = res
		updateApplyAudit(form.value).then(() => {
			open.value = false
			getList()
		})
	}

	function getListUser() {
		listUser().then(res => {
			userOptions.value = res.rows
		})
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
			applyNo: null,
			planId: null,
			planNo: null,
			applyType: null,
			replenishId: null,
			replenishNo: null,
			applyUser: null,
			applyTime: null,
			applyStatus: null,
			auditUser: null,
			auditTime: null,
			auditStatus: null,
			auditComment: null,
			remark: null
		};
		scmPurchaseApplyDetailList.value = [];
		proxy.resetForm("applyAuditRef");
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
		title.value = "添加采购申请";
	}

	/** 修改按钮操作 */
	function handleUpdate(row) {
		reset();
		const _id = row.id || ids.value
		getApplyAudit(_id).then(response => {
			form.value = response.data;
			scmPurchaseApplyDetailList.value = response.data.scmPurchaseApplyDetailList;
			open.value = true;
			title.value = "修改采购申请";
		});
	}

	function submitForm() {
		proxy.$refs["applyAuditRef"].validate(valid => {
			if (valid) {
				form.value.scmPurchaseApplyDetailList = scmPurchaseApplyDetailList.value;
				if (form.value.id != null) {
					updateApplyAudit(form.value).then(response => {
						proxy.$modal.msgSuccess("修改成功");
						open.value = false;
						getList();
					});
				} else {
					addApplyAudit(form.value).then(response => {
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
		proxy.$modal.confirm('是否确认删除采购申请编号为"' + _ids + '"的数据项？').then(function() {
			return delApplyAudit(_ids);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}

	/** 采购申请明细序号 */
	function rowScmPurchaseApplyDetailIndex({
		row,
		rowIndex
	}) {
		row.index = rowIndex + 1;
	}

	/** 采购申请明细添加按钮操作 */
	function handleAddScmPurchaseApplyDetail() {
		let obj = {};
		obj.materialId = "";
		obj.price = "";
		obj.quantity = "";
		obj.requireQuantity = "";
		obj.requireDate = "";
		obj.detailRemark = "";
		scmPurchaseApplyDetailList.value.push(obj);
	}

	/** 采购申请明细删除按钮操作 */
	function handleDeleteScmPurchaseApplyDetail() {
		if (checkedScmPurchaseApplyDetail.value.length == 0) {
			proxy.$modal.msgError("请先选择要删除的采购申请明细数据");
		} else {
			const scmPurchaseApplyDetails = scmPurchaseApplyDetailList.value;
			const checkedScmPurchaseApplyDetails = checkedScmPurchaseApplyDetail.value;
			scmPurchaseApplyDetailList.value = scmPurchaseApplyDetails.filter(function(item) {
				return checkedScmPurchaseApplyDetails.indexOf(item.index) == -1
			});
		}
	}

	/** 复选框选中数据 */
	function handleScmPurchaseApplyDetailSelectionChange(selection) {
		checkedScmPurchaseApplyDetail.value = selection.map(item => item.index)
	}

	/** 导出按钮操作 */
	function handleExport() {
		ElMessageBox.confirm('是否确认导出所有采购申请数据项?', "警告", {
			confirmButtonText: "确定",
			cancelButtonText: "取消",
			type: "warning"
		}).then(function() {
			return exportApplyAudit(val).then(res => {
				proxy.download(res.msg);
			});
		})
	}

	getList();
	getListUser()  //进页面拉用户列表
</script>