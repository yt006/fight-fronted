<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="流水号" prop="serialNo">
                  <el-input
                      v-model="queryParams.serialNo"
                      placeholder="请输入流水号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="领料单号" prop="requisitionId">
                  <el-input
                      v-model="queryParams.requisitionId"
                      placeholder="请输入领料单号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                                  <el-form-item label="物料名称" prop="materialName">
                  <el-input
                      v-model="queryParams.materialName"
                      placeholder="请输入物料名称"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                                                                                                                                                                  <el-form-item label="检验人" prop="checkUser">
                  <el-input
                      v-model="queryParams.checkUser"
                      placeholder="请输入检验人"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="检验时间" prop="checkDate">
                  <el-date-picker clearable
                                  v-model="queryParams.checkDate"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择检验时间">
                  </el-date-picker>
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
          v-hasPermi="['mesCheck:materialCheck:add']"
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
          v-hasPermi="['mesCheck:materialCheck:edit']"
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
          v-hasPermi="['mesCheck:materialCheck:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['mesCheck:materialCheck:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="materialCheckList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                          <el-table-column label="流水号" align="center" prop="serialNo"/>
                                                          <el-table-column label="领料单号" align="center" prop="requisitionId"/>
                                                          <el-table-column label="物料名称" align="center" prop="materialName"/>
														  <el-table-column label="规格" align="center" prop="productSpecification"/>
														  <el-table-column label="型号" align="center" prop="productModel"/>
														  <el-table-column label="单位" align="center" prop="productUnit"/>
                                                          <el-table-column label="需求数量" align="center" prop="requireQuantity"/>
                                                          <el-table-column label="已领数量" align="center" prop="receiveQuantity"/>
                                                          <el-table-column label="抽检数量" align="center" prop="checkQuantity"/>
														  <el-table-column label="检验项" align="center" prop="checkProject"/>
                                                          <el-table-column label="标准值上限" align="center" prop="maxValue"/>
                                                          <el-table-column label="标准值下限" align="center" prop="minValue"/>
														  <el-table-column label="检验值" align="center" prop="checkValue"/>
                                                          <el-table-column label="检验结果" align="center" prop="checkResult">
              <template #default="scope">
                                      <dict-tag :options="mes_check_result" :value="scope.row.checkResult"/>
                                </template>
            </el-table-column>
                                                          <!-- <el-table-column label="备注" align="center" prop="remark"/> -->
                                                          <el-table-column label="检验人" align="center" prop="checkUser"/>
                                                          <el-table-column label="检验时间" align="center" prop="checkDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.checkDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['mesCheck:materialCheck:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['mesCheck:materialCheck:remove']">删除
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

  <!-- 添加或修改来料检验对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="materialCheckRef" :model="form" :rules="rules" label-width="80px">
					 <el-form-item label="领料编号" prop="requisitionNum">
					    <el-input v-model="form.requisitionNum" placeholder="请输入领料编号">
							<template #append>
								<el-button v-no-more-click @click="handleSelectRequisition">选择</el-button>
							</template>
						</el-input>
					  </el-form-item>
                     <el-form-item label="物料名称" prop="materialName">
                        <el-input v-model="form.materialName" placeholder="请输入物料名称"/>
                      </el-form-item>
                      <el-form-item label="抽检数量" prop="checkQuantity">
                        <el-input v-model="form.checkQuantity" placeholder="请输入抽检数量"/>
                      </el-form-item>
                      <el-form-item label="检验值" prop="checkValue">
                        <el-input v-model="form.checkValue" placeholder="请输入检验值"/>
                      </el-form-item>
                      <el-form-item label="检验结果" prop="checkResult">
                        <el-select v-model="form.checkResult" placeholder="请选择检验结果">
                          <el-option
                              v-for="dict in mes_check_result"
                              :key="dict.value"
                              :label="dict.label"
                              :value="dict.value"
                           ></el-option>
                        </el-select>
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
  <RequisitionSelect :open="requisitionSelectOpen" @onCancel="handleRequisitionCancel" @onSelected="handleRequisitionSelected" />
  </div>
</template>

<script setup name="MaterialCheck">
  import { listMaterialCheck, getMaterialCheck, delMaterialCheck, addMaterialCheck, updateMaterialCheck, exportMaterialCheck } from "@/api/mesCheck/materialCheck";
  import {  ElMessageBox } from 'element-plus'
  import {listRequisitionApply} from '@/api/mesProduct/requisitionApply'
//import { ref } from "vue";
import RequisitionSelect from"@/components/product/RequisitionSelect"
  const {proxy} = getCurrentInstance();
  const { mes_check_result } = proxy.useDict('mes_check_result')                                                                                                                                                                                                                                                                                  
  const materialCheckList = ref([]);
  const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
  //const requisition = ref([])  //领料单列表数据
  const requisitionSelectOpen=ref(false) //开关(默认为关)
                                                                                                                                                                                                                                                                        const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
                                                            serialNo: null,                                                    materialRequisitionId: null,                                                                        materialId: null,                                                                                                                                                                                                                                        checkUser: null,                                                    checkDate: null                        },
    rules: {
         materialName: [
                {
                  required: true, message: "物料名称不能为空", trigger: "blur" }
              ],                                                                                                                                                checkQuantity: [
                {
                  required: true, message: "抽检数量不能为空", trigger: "blur" }
              ], 
			  checkValue: [
                {
                  required: true, message: "检验值不能为空", trigger: "blur" }
              ],
			  checkResult: [
                {
                  required: true, message: "检验结果不能为空", trigger: "change" }
              ],
			  requisitionNum:[
			  	{
				  required: true, message: "领料编号不能为空", trigger: "blur"}
			  ],
				
			}
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询来料检验列表 */
  function getList() {
    loading.value = true;
        listMaterialCheck(queryParams.value).then(response => {
            materialCheckList.value = response.rows;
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
                                        id: null,                                                    serialNo: null,                                                    materialRequisitionId: null,                                                    materialRequisitionNo: null,                                                    materialId: null,                                                    checkStandardId: null,                                                    requireQuantity: null,                                                    receiveQuantity: null,                                                    checkQuantity: null,                                                    checkValue: null,                                                    maxValue: null,                                                    minValue: null,                                                    checkResult: null,                                                    remark: null,                                                    checkUser: null,                                                    checkDate: null                        };
          proxy.resetForm("materialCheckRef");
  }
function handleSelectRequisition(){
	requisitionSelectOpen.value=true;
}
function handleRequisitionSelected(list){
	if(list&&list.length>0){
		const requisition = list[0];
		form.value.requisitionNum=requisition.id
		form.value.requisitionId = requisition.serialNo;
	}
	requisitionSelectOpen.value = false;
}
	function handleRequisitionCancel() {
	  requisitionSelectOpen.value = false;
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
    title.value = "添加来料检验";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getMaterialCheck(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                                                                                                                                      open.value = true;
      title.value = "修改来料检验";
    });
  }

  function submitForm() {
    proxy.$refs["materialCheckRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                                                                                                                        if (form.value.id != null) {
          updateMaterialCheck(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addMaterialCheck(form.value).then(response => {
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
    proxy.$modal.confirm('是否确认删除来料检验编号为"' + _ids + '"的数据项？').then(function() {
      return delMaterialCheck(_ids);
    }).then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
  }

    /** 导出按钮操作 */
  function handleExport() {
    ElMessageBox.confirm('是否确认导出所有来料检验数据项?', "警告", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning"
    }).then(function () {
      return exportMaterialCheck(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
