<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="到货单号" prop="arriveNo">
                  <el-input
                      v-model="queryParams.arriveNo"
                      placeholder="请输入到货单号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="合同id" prop="contractId">
                  <el-input
                      v-model="queryParams.contractId"
                      placeholder="请输入合同id"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="合同编号" prop="contractNo">
                  <el-input
                      v-model="queryParams.contractNo"
                      placeholder="请输入合同编号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="供应商id" prop="supplierId">
                  <el-input
                      v-model="queryParams.supplierId"
                      placeholder="请输入供应商id"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="到货日期" prop="arriveDate">
                  <el-date-picker clearable
                                  v-model="queryParams.arriveDate"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择到货日期">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="状态 0未入库 1已入库" prop="status">
                  <el-select v-model="queryParams.status" placeholder="请选择状态 0未入库 1已入库" clearable>
                    <el-option label="请选择字典生成" value=""/>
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
          v-hasPermi="['purchase:arrive:add']"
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
          v-hasPermi="['purchase:arrive:edit']"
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
          v-hasPermi="['purchase:arrive:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['purchase:arrive:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="arriveList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                          <el-table-column label="到货单号" align="center" prop="arriveNo"/>
                                                          <el-table-column label="合同id" align="center" prop="contractId"/>
                                                          <el-table-column label="合同编号" align="center" prop="contractNo"/>
                                                          <el-table-column label="供应商id" align="center" prop="supplierId"/>
                                                          <el-table-column label="到货日期" align="center" prop="arriveDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.arriveDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="状态 0未入库 1已入库" align="center" prop="status"/>
                                                          <el-table-column label="备注" align="center" prop="remark"/>
                                                                                            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['purchase:arrive:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['purchase:arrive:remove']">删除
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

  <!-- 添加或修改采购到货对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="arriveRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                          <el-form-item label="到货单号" prop="arriveNo">
                        <el-input v-model="form.arriveNo" placeholder="请输入到货单号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="合同id" prop="contractId">
                        <el-input v-model="form.contractId" placeholder="请输入合同id"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="合同编号" prop="contractNo">
                        <el-input v-model="form.contractNo" placeholder="请输入合同编号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="供应商id" prop="supplierId">
                        <el-input v-model="form.supplierId" placeholder="请输入供应商id"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="到货日期" prop="arriveDate">
                        <el-date-picker clearable
                                        v-model="form.arriveDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择到货日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="状态 0未入库 1已入库" prop="status">
                        <el-radio-group v-model="form.status">
                          <el-radio label="1">请选择字典生成</el-radio>
                        </el-radio-group>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" placeholder="请输入备注"/>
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

<script setup name="Arrive">
  import { listArrive, getArrive, delArrive, addArrive, updateArrive, exportArrive } from "@/api/purchase/arrive";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                                                                                                                                                                                        
  const arriveList = ref([]);
        const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
        const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
                                                                                                                                                                        const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
                                                            arriveNo: null,                                                    contractId: null,                                                    contractNo: null,                                                    supplierId: null,                                                    arriveDate: null,                                                    status: null,                                                                                    },
    rules: {
                                                                                                                                                                                                                    }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询采购到货列表 */
  function getList() {
    loading.value = true;
                                                                                                                                                                                                                                                                                                                                                listArrive(queryParams.value).then(response => {
            arriveList.value = response.rows;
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
                                        id: null,                                                    arriveNo: null,                                                    contractId: null,                                                    contractNo: null,                                                    supplierId: null,                                                    arriveDate: null,                                                    status: null,                                                    remark: null,                                                    createBy: null,                                                    createTime: null                        };
          proxy.resetForm("arriveRef");
  }

  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  /** 重置按钮操作 */
  function resetQuery() {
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
    title.value = "添加采购到货";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getArrive(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                              open.value = true;
      title.value = "修改采购到货";
    });
  }

  function submitForm() {
    proxy.$refs["arriveRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                        if (form.value.id != null) {
          updateArrive(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addArrive(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除采购到货编号为"' + _ids + '"的数据项？').then(function() {
      return delArrive(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有采购到货数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportArrive(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
