<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                                                          <el-form-item label="业务类型" prop="bizType">
                  <el-select v-model="queryParams.bizType" placeholder="请选择业务类型" clearable>
                    <el-option
                        v-for="dict in wms_apply_type"
                        :key="dict.value"
                        :label="dict.label"
                        :value="dict.value"
                    />
                  </el-select>
                </el-form-item>
                                                                                                                                  <el-form-item label="合同类型" prop="contractType">
                  <el-select v-model="queryParams.contractType" placeholder="请选择合同类型" clearable>
                    <el-option
                        v-for="dict in contract_type"
                        :key="dict.value"
                        :label="dict.label"
                        :value="dict.value"
                    />
                  </el-select>
                </el-form-item>
                                                                                                                  <el-form-item label="申请人" prop="applyUser">
                  <el-input
                      v-model="queryParams.applyUser"
                      placeholder="请输入申请人"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="申请日期" style="width: 308px">
                  <el-date-picker
                      v-model="daterangeApplyTime"
                      value-format="YYYY-MM-DD"
                      type="daterange"
                      range-separator="-"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                  ></el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="申请状态" prop="applyStatus">
                  <el-select v-model="queryParams.applyStatus" placeholder="请选择申请状态" clearable>
                    <el-option
                        v-for="dict in apply_status"
                        :key="dict.value"
                        :label="dict.label"
                        :value="dict.value"
                    />
                  </el-select>
                </el-form-item>
                                                                                                  <el-form-item label="审核人" prop="auditUser">
                  <el-select v-model="queryParams.auditUser" placeholder="请选择审核人" clearable>
                    <el-option label="请选择字典生成" value=""/>
                  </el-select>
                </el-form-item>

                                                                                                  <el-form-item label="审核日期" style="width: 308px">
                  <el-date-picker
                      v-model="daterangeAuditTime"
                      value-format="YYYY-MM-DD"
                      type="daterange"
                      range-separator="-"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                  ></el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="审核状态" prop="auditStatus">
                  <el-select v-model="queryParams.auditStatus" placeholder="请选择审核状态" clearable>
                    <el-option
                        v-for="dict in audit_status"
                        :key="dict.value"
                        :label="dict.label"
                        :value="dict.value"
                    />
                  </el-select>
                </el-form-item>
                                                                                  <el-form-item>
      <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
      <el-button icon="Refresh" @click="resetQuery">重置</el-button>
    </el-form-item>
  </el-form>

  <el-row :gutter="10" class="mb8">
    <el-col :span="1.5">
      <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['wmsApply:inWhApplyAudit:add']"
      >新增
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['wmsApply:inWhApplyAudit:edit']"
      >修改
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['wmsApply:inWhApplyAudit:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['wmsApply:inWhApplyAudit:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="inWhApplyAuditList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                                                                                                  <el-table-column label="业务类型" align="center" prop="bizType">
              <template #default="scope">
                                      <dict-tag :options="wms_apply_type" :value="scope.row.bizType"/>
                                </template>
            </el-table-column>
                                                                                                                                  <el-table-column label="合同类型" align="center" prop="contractType">
              <template #default="scope">
                                      <dict-tag :options="contract_type" :value="scope.row.contractType"/>
                                </template>
            </el-table-column>
                                                          <el-table-column label="申请类型" align="center" prop="applyType">
              <template #default="scope">
                                      <dict-tag :options="wms_apply_type" :value="scope.row.applyType"/>
                                </template>
            </el-table-column>
                                                          <el-table-column label="申请人" align="center" prop="applyUser"/>
                                                          <el-table-column label="申请日期" align="center" prop="applyTime" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="申请状态" align="center" prop="applyStatus">
              <template #default="scope">
                                      <dict-tag :options="apply_status" :value="scope.row.applyStatus"/>
                                </template>
            </el-table-column>
                                                          <el-table-column label="审核人" align="center" prop="auditUser"/>
                                                          <el-table-column label="审核日期" align="center" prop="auditTime" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.auditTime, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="审核状态" align="center" prop="auditStatus">
              <template #default="scope">
                                      <dict-tag :options="audit_status" :value="scope.row.auditStatus"/>
                                </template>
            </el-table-column>
                                                                                                                                <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['wmsApply:inWhApplyAudit:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['wmsApply:inWhApplyAudit:remove']">删除
        </el-button>
      </template>
    </el-table-column>
  </el-table>

  <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
  />

  <!-- 添加或修改入库申请对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="inWhApplyAuditRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                                                                  <el-form-item label="业务类型" prop="bizType">
                        <el-select v-model="form.bizType" placeholder="请选择业务类型">
                          <el-option
                              v-for="dict in wms_apply_type"
                              :key="dict.value"
                              :label="dict.label"
                                                            :value="dict.value"
                                                        ></el-option>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                                                          <el-form-item label="合同类型" prop="contractType">
                        <el-select v-model="form.contractType" placeholder="请选择合同类型">
                          <el-option
                              v-for="dict in contract_type"
                              :key="dict.value"
                              :label="dict.label"
                                                            :value="dict.value"
                                                        ></el-option>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                  <el-form-item label="申请类型" prop="applyType">
                        <el-select v-model="form.applyType" placeholder="请选择申请类型">
                          <el-option
                              v-for="dict in wms_apply_type"
                              :key="dict.value"
                              :label="dict.label"
                                                            :value="dict.value"
                                                        ></el-option>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                  <el-form-item label="申请人" prop="applyUser">
                        <el-input v-model="form.applyUser" placeholder="请输入申请人"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="申请日期" prop="applyTime">
                        <el-date-picker clearable
                                        v-model="form.applyTime"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择申请日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="申请状态" prop="applyStatus">
                        <el-select v-model="form.applyStatus" placeholder="请选择申请状态">
                          <el-option
                              v-for="dict in apply_status"
                              :key="dict.value"
                              :label="dict.label"
                                                            :value="dict.value"
                                                        ></el-option>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                  <el-form-item label="审核人" prop="auditUser">
                        <el-select v-model="form.auditUser" placeholder="请选择审核人">
                          <el-option label="请选择字典生成" value=""/>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="审核日期" prop="auditTime">
                        <el-date-picker clearable
                                        v-model="form.auditTime"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择审核日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="审核状态" prop="auditStatus">
                        <el-select v-model="form.auditStatus" placeholder="请选择审核状态">
                          <el-option
                              v-for="dict in audit_status"
                              :key="dict.value"
                              :label="dict.label"
                                                            :value="dict.value"
                                                        ></el-option>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                  <el-form-item label="审核意见" prop="auditComment">
                        <el-input v-model="form.auditComment" placeholder="请输入审核意见"/>
                      </el-form-item>
                                                                                                            </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
                                                                    </div>
</template>

<script setup name="InWhApplyAudit">
  import { listInWhApplyAudit, getInWhApplyAudit, delInWhApplyAudit, addInWhApplyAudit, updateInWhApplyAudit, exportInWhApplyAudit } from "@/api/wmsApply/inWhApplyAudit";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          const { wms_apply_type } = proxy.useDict('wms_apply_type')
                    

                          

                          

                          const { contract_type } = proxy.useDict('contract_type')
                    

                          const { wms_apply_type } = proxy.useDict('wms_apply_type')
                    

                          

                          

                          const { apply_status } = proxy.useDict('apply_status')
                    

                          

                          

                          const { audit_status } = proxy.useDict('audit_status')
                    

                          

                          

                          

                                                                                                                                                                                                                                                                                                        
  const inWhApplyAuditList = ref([]);
        const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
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
                                                                                                    bizType: null,                                                                                            contractType: null,                                                                        applyUser: null,                                                    applyTime: null,                                                    applyStatus: null,                                                    auditUser: null,                                                    auditTime: null,                                                    auditStatus: null,                                                                                    },
    rules: {
                                                                                                                                                                                                                                                                                                                                                                }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询入库申请列表 */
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
                                                                                    listInWhApplyAudit(queryParams.value).then(response => {
            inWhApplyAuditList.value = response.rows;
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
                                        id: null,                                                    serialNo: null,                                                    bizBillId: null,                                                    bizType: null,                                                    supplierId: null,                                                    contractId: null,                                                    contractType: null,                                                    applyType: null,                                                    applyUser: null,                                                    applyTime: null,                                                    applyStatus: null,                                                    auditUser: null,                                                    auditTime: null,                                                    auditStatus: null,                                                    auditComment: null,                                                    remark: null,                                                    billStatus: null                        };
          proxy.resetForm("inWhApplyAuditRef");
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
    title.value = "添加入库申请";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getInWhApplyAudit(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                                                                                                                                                          open.value = true;
      title.value = "修改入库申请";
    });
  }

  function submitForm() {
    proxy.$refs["inWhApplyAuditRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                                                                                                                                        if (form.value.id != null) {
          updateInWhApplyAudit(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addInWhApplyAudit(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除入库申请编号为"' + _ids + '"的数据项？').then(function() {
      return delInWhApplyAudit(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有入库申请数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportInWhApplyAudit(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
