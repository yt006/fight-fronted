<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="作业名称" prop="name">
                  <el-input
                      v-model="queryParams.name"
                      placeholder="请输入作业名称"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="生产计划编号" prop="planId">
                  <el-input
                      v-model="queryParams.planId"
                      placeholder="请输入生产计划编号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="计划排产编号" prop="scheduleId">
                  <el-input
                      v-model="queryParams.scheduleId"
                      placeholder="请输入计划排产编号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="产品id" prop="productId">
                  <el-input
                      v-model="queryParams.productId"
                      placeholder="请输入产品id"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="开始时间" prop="startTime">
                  <el-date-picker clearable
                                  v-model="queryParams.startTime"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择开始时间">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="结束时间" prop="endTime">
                  <el-date-picker clearable
                                  v-model="queryParams.endTime"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择结束时间">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="生产数量" prop="productQuantity">
                  <el-input
                      v-model="queryParams.productQuantity"
                      placeholder="请输入生产数量"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="作业状态：0未执行1执行中2已完成3异常" prop="status">
                  <el-select v-model="queryParams.status" placeholder="请选择作业状态：0未执行1执行中2已完成3异常" clearable>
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
          v-hasPermi="['mesProduct:productJob:add']"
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
          v-hasPermi="['mesProduct:productJob:edit']"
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
          v-hasPermi="['mesProduct:productJob:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['mesProduct:productJob:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="productJobList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                          <el-table-column label="作业名称" align="center" prop="name"/>
                                                          <el-table-column label="生产计划编号" align="center" prop="planId"/>
                                                          <el-table-column label="计划排产编号" align="center" prop="scheduleId"/>
                                                          <el-table-column label="产品id" align="center" prop="productId"/>
                                                          <el-table-column label="开始时间" align="center" prop="startTime" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.startTime, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="结束时间" align="center" prop="endTime" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.endTime, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="生产数量" align="center" prop="productQuantity"/>
                                                          <el-table-column label="作业状态：0未执行1执行中2已完成3异常" align="center" prop="status"/>
                                                          <el-table-column label="备注" align="center" prop="remark"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['mesProduct:productJob:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['mesProduct:productJob:remove']">删除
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

  <!-- 添加或修改生产作业对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="productJobRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                          <el-form-item label="作业名称" prop="name">
                        <el-input v-model="form.name" placeholder="请输入作业名称"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="生产计划编号" prop="planId">
                        <el-input v-model="form.planId" placeholder="请输入生产计划编号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="计划排产编号" prop="scheduleId">
                        <el-input v-model="form.scheduleId" placeholder="请输入计划排产编号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="产品id" prop="productId">
                        <el-input v-model="form.productId" placeholder="请输入产品id"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="开始时间" prop="startTime">
                        <el-date-picker clearable
                                        v-model="form.startTime"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择开始时间">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="结束时间" prop="endTime">
                        <el-date-picker clearable
                                        v-model="form.endTime"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择结束时间">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="生产数量" prop="productQuantity">
                        <el-input v-model="form.productQuantity" placeholder="请输入生产数量"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="作业状态：0未执行1执行中2已完成3异常" prop="status">
                        <el-radio-group v-model="form.status">
                          <el-radio label="1">请选择字典生成</el-radio>
                        </el-radio-group>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" placeholder="请输入备注"/>
                      </el-form-item>
                                                                          <el-divider content-position="center">生产作业物料信息</el-divider>
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button type="primary" icon="Plus" @click="handleAddMesProductJobMaterial">添加</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button type="danger" icon="Delete" @click="handleDeleteMesProductJobMaterial">删除</el-button>
            </el-col>
          </el-row>
          <el-table :data="mesProductJobMaterialList" :row-class-name="rowMesProductJobMaterialIndex"
                    @selection-change="handleMesProductJobMaterialSelectionChange" ref="mesProductJobMaterial">
            <el-table-column type="selection" width="50" align="center"/>
            <el-table-column label="序号" align="center" prop="index" width="50"/>
                                                                                                                                                                                                                                                                    <el-table-column label="物料档案编号" prop="materialId" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.materialId" placeholder="请输入物料档案编号"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="消耗数量" prop="usageQuantity" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.usageQuantity" placeholder="请输入消耗数量"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="备注" prop="detailRemark" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.detailRemark" placeholder="请输入备注"/>
                      </template>
                    </el-table-column>
                                          </el-table>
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

<script setup name="ProductJob">
  import { listProductJob, getProductJob, delProductJob, addProductJob, updateProductJob, exportProductJob } from "@/api/mesProduct/productJob";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                                                                                                                                                                                                                                                                                                                                                                                                          
  const productJobList = ref([]);
            const mesProductJobMaterialList = ref([]);
        const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
            const checkedMesProductJobMaterial = ref([]);
        const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
                                                                                                                                                                        const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
                                                            name: null,                                                    planId: null,                                                    scheduleId: null,                                                    productId: null,                                                    startTime: null,                                                    endTime: null,                                                    productQuantity: null,                                                    status: null,                                            },
    rules: {
                                                                                                                                                                                                                    }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询生产作业列表 */
  function getList() {
    loading.value = true;
                                                                                                                                                                                                                                                                                                                                                listProductJob(queryParams.value).then(response => {
            productJobList.value = response.rows;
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
                                        id: null,                                                    name: null,                                                    planId: null,                                                    scheduleId: null,                                                    productId: null,                                                    startTime: null,                                                    endTime: null,                                                    productQuantity: null,                                                    status: null,                                                    remark: null                        };
                    mesProductJobMaterialList.value = [];
          proxy.resetForm("productJobRef");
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
    title.value = "添加生产作业";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getProductJob(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                        mesProductJobMaterialList.value = response.data.mesProductJobMaterialList;
              open.value = true;
      title.value = "修改生产作业";
    });
  }

  function submitForm() {
    proxy.$refs["productJobRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                        form.value.mesProductJobMaterialList = mesProductJobMaterialList.value;
                if (form.value.id != null) {
          updateProductJob(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addProductJob(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除生产作业编号为"' + _ids + '"的数据项？').then(function() {
      return delProductJob(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 生产作业物料序号 */
  function rowMesProductJobMaterialIndex({ row, rowIndex }) {
    row.index = rowIndex + 1;
  }

  /** 生产作业物料添加按钮操作 */
  function handleAddMesProductJobMaterial() {
    let obj = {};
                                    obj.materialId = "";
                obj.usageQuantity = "";
                obj.detailRemark = "";
            mesProductJobMaterialList.value.push(obj);
  }

  /** 生产作业物料删除按钮操作 */
  function handleDeleteMesProductJobMaterial() {
    if (checkedMesProductJobMaterial.value.length == 0) {
      proxy.$modal.msgError("请先选择要删除的生产作业物料数据");
    } else {
      const mesProductJobMaterials = mesProductJobMaterialList.value;
    const checkedMesProductJobMaterials = checkedMesProductJobMaterial.value;
      mesProductJobMaterialList.value = mesProductJobMaterials.filter(function(item) {
        return checkedMesProductJobMaterials.indexOf(item.index) == -1
      });
    }
  }

  /** 复选框选中数据 */
  function handleMesProductJobMaterialSelectionChange(selection) {
    checkedMesProductJobMaterial.value = selection.map(item => item.index)
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有生产作业数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportProductJob(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
