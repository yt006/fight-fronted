<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                                          <el-form-item label="模型名称" prop="modelName">
                  <el-input
                      v-model="queryParams.modelName"
                      placeholder="请输入模型名称"
                      clearable
                      @keyup.enter="handleQuery"
                  />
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
          v-hasPermi="['mesModel:productModel:add']"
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
          v-hasPermi="['mesModel:productModel:edit']"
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
          v-hasPermi="['mesModel:productModel:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['mesModel:productModel:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="productModelList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                                                              <el-table-column label="模型名称" align="center" prop="modelName"/>
                                                        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['mesModel:productModel:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['mesModel:productModel:remove']">删除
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

  <!-- 添加或修改产品建模对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="productModelRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                          <el-form-item label="产品" prop="materialId">
                        <el-input v-model="form.materialId" placeholder="请输入产品"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="模型名称" prop="modelName">
                        <el-input v-model="form.modelName" placeholder="请输入模型名称"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="描述" prop="remark">
                        <el-input v-model="form.remark" type="textarea" placeholder="请输入内容"/>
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

<script setup name="ProductModel">
  import { listProductModel, getProductModel, delProductModel, addProductModel, updateProductModel, exportProductModel } from "@/api/mesModel/productModel";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                                                                                        
  const productModelList = ref([]);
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
                                                                                modelName: null,                                            },
    rules: {
                                                                                            materialId: [
                {
                  required: true, message: "产品不能为空", trigger: "blur" }
              ],                                                                                    modelName: [
                {
                  required: true, message: "模型名称不能为空", trigger: "blur" }
              ],                                            }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询产品建模列表 */
  function getList() {
    loading.value = true;
                                                                                                                                                listProductModel(queryParams.value).then(response => {
            productModelList.value = response.rows;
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
                                        id: null,                                                    materialId: null,                                                    modelName: null,                                                    remark: null                        };
          proxy.resetForm("productModelRef");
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
    title.value = "添加产品建模";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getProductModel(_id).then(response => {
      form.value = response.data;
                                                                                                      open.value = true;
      title.value = "修改产品建模";
    });
  }

  function submitForm() {
    proxy.$refs["productModelRef"].validate(valid => {
      if (valid) {
                                                                                        if (form.value.id != null) {
          updateProductModel(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addProductModel(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除产品建模编号为"' + _ids + '"的数据项？').then(function() {
      return delProductModel(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有产品建模数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportProductModel(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
