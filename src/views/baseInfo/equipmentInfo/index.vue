<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="编码" prop="code">
                  <el-input
                      v-model="queryParams.code"
                      placeholder="请输入编码"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="型号" prop="model">
                  <el-input
                      v-model="queryParams.model"
                      placeholder="请输入型号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="名称" prop="name">
                  <el-input
                      v-model="queryParams.name"
                      placeholder="请输入名称"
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
                                                                                                  <el-form-item label="生产批号" prop="batchNo">
                  <el-input
                      v-model="queryParams.batchNo"
                      placeholder="请输入生产批号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="制造商" prop="manufacturer">
                  <el-input
                      v-model="queryParams.manufacturer"
                      placeholder="请输入制造商"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="设备状态" prop="status">
                  <el-select v-model="queryParams.status" placeholder="请选择设备状态" clearable>
                    <el-option
                        v-for="dict in equipment_status"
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
          v-hasPermi="['baseInfo:equipmentInfo:add']"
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
          v-hasPermi="['baseInfo:equipmentInfo:edit']"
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
          v-hasPermi="['baseInfo:equipmentInfo:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['baseInfo:equipmentInfo:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="equipmentInfoList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
												<el-table-column label="名称" align="center" prop="name"/>
                                                          <el-table-column label="编码" align="center" prop="code"/>
                                                          <el-table-column label="型号" align="center" prop="model"/>
                                                          
                                                          <el-table-column label="生产日期" align="center" prop="productDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.productDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="生产批号" align="center" prop="batchNo"/>
                                                          <el-table-column label="制造商" align="center" prop="manufacturer"/>
                                                          <el-table-column label="设备状态" align="center" prop="status">
              <template #default="scope">
                                      <dict-tag :options="equipment_status" :value="scope.row.status"/>
                                </template>
            </el-table-column>
                                                                                                                                                                                                        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['baseInfo:equipmentInfo:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['baseInfo:equipmentInfo:remove']">删除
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

  <!-- 添加或修改设备信息对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="equipmentInfoRef" :model="form" :rules="rules" label-width="80px">
		<el-form-item label="名称" prop="name">
		  <el-input v-model="form.name" placeholder="请输入名称"/>
		</el-form-item>
                                                                                                                                          <el-form-item label="编码" prop="code">
                        <el-input v-model="form.code" placeholder="请输入编码"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="型号" prop="model">
                        <el-input v-model="form.model" placeholder="请输入型号"/>
                      </el-form-item>
                            
                                                                                                                                                                      <el-form-item label="生产日期" prop="productDate">
                        <el-date-picker clearable
                                        v-model="form.productDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择生产日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="生产批号" prop="batchNo">
                        <el-input v-model="form.batchNo" placeholder="请输入生产批号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="制造商" prop="manufacturer">
                        <el-input v-model="form.manufacturer" placeholder="请输入制造商"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="设备状态" prop="status">
                        <el-select v-model="form.status" placeholder="请选择设备状态">
                          <el-option
                              v-for="dict in equipment_status"
                              :key="dict.value"
                              :label="dict.label"
                                                            :value="dict.value"
                                                        ></el-option>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                  <el-form-item label="备注" prop="remark">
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

<script setup name="EquipmentInfo">
  import { listEquipmentInfo, getEquipmentInfo, delEquipmentInfo, addEquipmentInfo, updateEquipmentInfo, exportEquipmentInfo } from "@/api/baseInfo/equipmentInfo";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                          

                          

                          

                          const { equipment_status } = proxy.useDict('equipment_status')
                    

                          

                          

                          

                          

                          

                                                                                                                                                                                                                                        
  const equipmentInfoList = ref([]);
        const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
        const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
                                                                                          const daterangeProductDate = ref([]);
                                                                                                                                                  const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
                                                            code: null,                                                    model: null,                                                    name: null,                                                    productDate: null,                                                    batchNo: null,                                                    manufacturer: null,                                                    status: null,                                                                                                                            },
    rules: {
                                                                                                                                    name: [
                {
                  required: true, message: "名称不能为空", trigger: "blur" }
              ],                                                                                                                                                                                                            }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询设备信息列表 */
  function getList() {
    loading.value = true;
                                                                                            queryParams.value.params = {};
                                                                                                          if (null != daterangeProductDate && '' != daterangeProductDate) {
              queryParams.value.params["beginProductDate"] = daterangeProductDate.value[0];
              queryParams.value.params["endProductDate"] = daterangeProductDate.value[1];
            }
                                                                                                                                                    listEquipmentInfo(queryParams.value).then(response => {
            equipmentInfoList.value = response.rows;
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
                                        id: null,                                                    code: null,                                                    model: null,                                                    name: null,                                                    productDate: null,                                                    batchNo: null,                                                    manufacturer: null,                                                    status: null,                                                    remark: null,                                                    createBy: null,                                                    createTime: null,                                                    updateBy: null,                                                    updateTime: null                        };
          proxy.resetForm("equipmentInfoRef");
  }

  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  /** 重置按钮操作 */
  function resetQuery() {
                                                                                            daterangeProductDate.value = [];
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
    title.value = "添加设备信息";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getEquipmentInfo(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                                                                          open.value = true;
      title.value = "修改设备信息";
    });
  }

  function submitForm() {
    proxy.$refs["equipmentInfoRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                                                                        if (form.value.id != null) {
          updateEquipmentInfo(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addEquipmentInfo(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除设备信息编号为"' + _ids + '"的数据项？').then(function() {
      return delEquipmentInfo(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有设备信息数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportEquipmentInfo(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
