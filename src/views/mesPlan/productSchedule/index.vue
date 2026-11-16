<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="计划号" prop="planId">
                  <el-input
                      v-model="queryParams.planId"
                      placeholder="请输入计划号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                                  <el-form-item label="产品" prop="materialId">
                  <el-input
                      v-model="queryParams.materialId"
                      placeholder="请输入产品"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="BOM" prop="bomId">
                  <el-input
                      v-model="queryParams.bomId"
                      placeholder="请输入BOM"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="生产线" prop="productLineId">
                  <el-input
                      v-model="queryParams.productLineId"
                      placeholder="请输入生产线"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="工艺" prop="processId">
                  <el-input
                      v-model="queryParams.processId"
                      placeholder="请输入工艺"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                                                                  <el-form-item label="生产日期" style="width: 308px">
                  <el-date-picker
                      v-model="daterangeProductDate"
                      value-format="YYYY-MM-DD"
                      type="daterange"
                      range-separator="-"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                  ></el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="交货日期" style="width: 308px">
                  <el-date-picker
                      v-model="daterangeDeliveryDate"
                      value-format="YYYY-MM-DD"
                      type="daterange"
                      range-separator="-"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                  ></el-date-picker>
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
          v-hasPermi="['mesPlan:productSchedule:add']"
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
          v-hasPermi="['mesPlan:productSchedule:edit']"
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
          v-hasPermi="['mesPlan:productSchedule:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['mesPlan:productSchedule:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="productScheduleList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
       <el-table-column label="编号" align="center" prop="id"/>
       <el-table-column label="流水号" align="center" prop="serialNo"/>
	   <el-table-column label="计划号" align="center" prop="planSerialNo"/>
       <el-table-column label="产品" align="center" prop="productName"/>
	   <el-table-column label="型号" align="center" prop="productModel"/>
	   <el-table-column label="规格" align="center" prop="productSpecification"/>
	   <el-table-column label="单位" align="center" prop="productUnit"/>
       <el-table-column label="BOM" align="center" prop="bomName"/>
       <el-table-column label="生产线" align="center" prop="productLineName"/>
       <el-table-column label="工艺" align="center" prop="processName"/>
       <el-table-column label="项目" align="center" prop="projectName"/>
       <el-table-column label="待产数量" align="center" prop="requireQuantity"/>
       <el-table-column label="已产数量" align="center" prop="productQuantity"/>
       <el-table-column label="生产日期" align="center" prop="productDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.productDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
             <el-table-column label="交货日期" align="center" prop="deliveryDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.deliveryDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                                                              <el-table-column label="发布状态" align="center" prop="status"/>
              <el-table-column label="领料状态" align="center" prop="receiveStatus"/>
              <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['mesPlan:productSchedule:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['mesPlan:productSchedule:remove']">删除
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

  <!-- 添加或修改计划排产对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="productScheduleRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                          <el-form-item label="计划号" prop="planId">
                        <el-input v-model="form.planId" placeholder="请输入计划号"/>
                      </el-form-item>
                                                                                                                                                                                          <el-form-item label="产品" prop="materialId">
                        <el-input v-model="form.materialId" placeholder="请输入产品"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="BOM" prop="bomId">
                        <el-input v-model="form.bomId" placeholder="请输入BOM"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="生产线" prop="productLineId">
                        <el-input v-model="form.productLineId" placeholder="请输入生产线"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="工艺" prop="processId">
                        <el-input v-model="form.processId" placeholder="请输入工艺"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="项目" prop="projectId">
                        <el-input v-model="form.projectId" placeholder="请输入项目"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="待产数量" prop="requireQuantity">
                        <el-input v-model="form.requireQuantity" placeholder="请输入待产数量"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="已产数量" prop="productQuantity">
                        <el-input v-model="form.productQuantity" placeholder="请输入已产数量"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="生产日期" prop="productDate">
                        <el-date-picker clearable
                                        v-model="form.productDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择生产日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="交货日期" prop="deliveryDate">
                        <el-date-picker clearable
                                        v-model="form.deliveryDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择交货日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" type="textarea" placeholder="请输入内容"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="发布状态" prop="status">
                        <el-select v-model="form.status" placeholder="请选择发布状态">
                          <el-option label="请选择字典生成" value=""/>
                        </el-select>
                      </el-form-item>
                                                                                                                  <el-divider content-position="center">排产物料信息信息</el-divider>
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button type="primary" icon="Plus" @click="handleAddMesProductScheduleMaterial">添加</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button type="danger" icon="Delete" @click="handleDeleteMesProductScheduleMaterial">删除</el-button>
            </el-col>
          </el-row>
          <el-table :data="mesProductScheduleMaterialList" :row-class-name="rowMesProductScheduleMaterialIndex"
                    @selection-change="handleMesProductScheduleMaterialSelectionChange" ref="mesProductScheduleMaterial">
            <el-table-column type="selection" width="50" align="center"/>
            <el-table-column label="序号" align="center" prop="index" width="50"/>
                                                                                                                                                                                                                                                                    <el-table-column label="物料" prop="materialId" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.materialId" placeholder="请输入物料"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="需求数量" prop="requireQuantity" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.requireQuantity" placeholder="请输入需求数量"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="已用数量" prop="usageQuantity" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.usageQuantity" placeholder="请输入已用数量"/>
                      </template>
                    </el-table-column>
                                                                                                          <el-table-column label="剩余数量" prop="leftQuantity" width="150">
                      <template #default="scope">
                        <el-input v-model="scope.row.leftQuantity" placeholder="请输入剩余数量"/>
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

<script setup name="ProductSchedule">
  import { listProductSchedule, getProductSchedule, delProductSchedule, addProductSchedule, updateProductSchedule, exportProductSchedule } from "@/api/mesPlan/productSchedule";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
  const productScheduleList = ref([]);
            const mesProductScheduleMaterialList = ref([]);
        const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
            const checkedMesProductScheduleMaterial = ref([]);
        const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
                                                                                                                                                                                          const daterangeProductDate = ref([]);
                                    const daterangeDeliveryDate = ref([]);
                                                                                  const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
                                                            planId: null,                                                                        materialId: null,                                                    bomId: null,                                                    productLineId: null,                                                    processId: null,                                                                                                                productDate: null,                                                    deliveryDate: null,                                                                                                        },
    rules: {
                                                                                            planId: [
                {
                  required: true, message: "计划号不能为空", trigger: "blur" }
              ],                                                                                                                            bomId: [
                {
                  required: true, message: "BOM不能为空", trigger: "blur" }
              ],                                                                                    productLineId: [
                {
                  required: true, message: "生产线不能为空", trigger: "blur" }
              ],                                                                                    processId: [
                {
                  required: true, message: "工艺不能为空", trigger: "blur" }
              ],                                                                                                        requireQuantity: [
                {
                  required: true, message: "待产数量不能为空", trigger: "blur" }
              ],                                                                                                                                                                    }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询计划排产列表 */
  function getList() {
    loading.value = true;
                                                                                                                                                                                            queryParams.value.params = {};
                                                                                                                                                                                                          if (null != daterangeProductDate && '' != daterangeProductDate) {
              queryParams.value.params["beginProductDate"] = daterangeProductDate.value[0];
              queryParams.value.params["endProductDate"] = daterangeProductDate.value[1];
            }
                                      if (null != daterangeDeliveryDate && '' != daterangeDeliveryDate) {
              queryParams.value.params["beginDeliveryDate"] = daterangeDeliveryDate.value[0];
              queryParams.value.params["endDeliveryDate"] = daterangeDeliveryDate.value[1];
            }
                                                                                    listProductSchedule(queryParams.value).then(response => {
            productScheduleList.value = response.rows;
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
                                        id: null,                                                    planId: null,                                                    orderId: null,                                                    materialId: null,                                                    bomId: null,                                                    productLineId: null,                                                    processId: null,                                                    projectId: null,                                                    requireQuantity: null,                                                    productQuantity: null,                                                    productDate: null,                                                    deliveryDate: null,                                                    remark: null,                                                    status: null,                                                    receiveStatus: null,                                                    serialNo: null                        };
                    mesProductScheduleMaterialList.value = [];
          proxy.resetForm("productScheduleRef");
  }

  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  /** 重置按钮操作 */
  function resetQuery() {
                                                                                                                                                                                            daterangeProductDate.value = [];
                                      daterangeDeliveryDate.value = [];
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
    title.value = "添加计划排产";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getProductSchedule(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                                                                                                                                                mesProductScheduleMaterialList.value = response.data.mesProductScheduleMaterialList;
              open.value = true;
      title.value = "修改计划排产";
    });
  }

  function submitForm() {
    proxy.$refs["productScheduleRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                                                                                                                        form.value.mesProductScheduleMaterialList = mesProductScheduleMaterialList.value;
                if (form.value.id != null) {
          updateProductSchedule(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addProductSchedule(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除计划排产编号为"' + _ids + '"的数据项？').then(function() {
      return delProductSchedule(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 排产物料信息序号 */
  function rowMesProductScheduleMaterialIndex({ row, rowIndex }) {
    row.index = rowIndex + 1;
  }

  /** 排产物料信息添加按钮操作 */
  function handleAddMesProductScheduleMaterial() {
    let obj = {};
                                    obj.materialId = "";
                obj.requireQuantity = "";
                obj.usageQuantity = "";
                obj.leftQuantity = "";
                obj.remark = "";
            mesProductScheduleMaterialList.value.push(obj);
  }

  /** 排产物料信息删除按钮操作 */
  function handleDeleteMesProductScheduleMaterial() {
    if (checkedMesProductScheduleMaterial.value.length == 0) {
      proxy.$modal.msgError("请先选择要删除的排产物料信息数据");
    } else {
      const mesProductScheduleMaterials = mesProductScheduleMaterialList.value;
    const checkedMesProductScheduleMaterials = checkedMesProductScheduleMaterial.value;
      mesProductScheduleMaterialList.value = mesProductScheduleMaterials.filter(function(item) {
        return checkedMesProductScheduleMaterials.indexOf(item.index) == -1
      });
    }
  }

  /** 复选框选中数据 */
  function handleMesProductScheduleMaterialSelectionChange(selection) {
    checkedMesProductScheduleMaterial.value = selection.map(item => item.index)
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有计划排产数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportProductSchedule(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
