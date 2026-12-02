<template>
<div class="app-container">
  <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
                                                                                          <el-form-item label="合同编号" prop="contractNo">
                  <el-input
                      v-model="queryParams.contractNo"
                      placeholder="请输入合同编号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="订单id" prop="orderId">
                  <el-input
                      v-model="queryParams.orderId"
                      placeholder="请输入订单id"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="订单编号" prop="orderNo">
                  <el-input
                      v-model="queryParams.orderNo"
                      placeholder="请输入订单编号"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="业务员" prop="workStaff">
                  <el-input
                      v-model="queryParams.workStaff"
                      placeholder="请输入业务员"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="客户id" prop="customerId">
                  <el-input
                      v-model="queryParams.customerId"
                      placeholder="请输入客户id"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="交货日期" prop="deliveryDate">
                  <el-date-picker clearable
                                  v-model="queryParams.deliveryDate"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择交货日期">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="收货地址" prop="address">
                  <el-input
                      v-model="queryParams.address"
                      placeholder="请输入收货地址"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="联系人" prop="contact">
                  <el-input
                      v-model="queryParams.contact"
                      placeholder="请输入联系人"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="联系电话" prop="contactTel">
                  <el-input
                      v-model="queryParams.contactTel"
                      placeholder="请输入联系电话"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="送货方式" prop="deliveryType">
                  <el-select v-model="queryParams.deliveryType" placeholder="请选择送货方式" clearable>
                    <el-option label="请选择字典生成" value=""/>
                  </el-select>
                </el-form-item>

                                                                                                  <el-form-item label="合同金额" prop="contractAmount">
                  <el-input
                      v-model="queryParams.contractAmount"
                      placeholder="请输入合同金额"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="签订日期" prop="signDate">
                  <el-date-picker clearable
                                  v-model="queryParams.signDate"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择签订日期">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="申请人" prop="applyUser">
                  <el-input
                      v-model="queryParams.applyUser"
                      placeholder="请输入申请人"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="申请时间" prop="applyTime">
                  <el-date-picker clearable
                                  v-model="queryParams.applyTime"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择申请时间">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="申请状态：0未提交1待审核2已审核" prop="applyStatus">
                  <el-select v-model="queryParams.applyStatus" placeholder="请选择申请状态：0未提交1待审核2已审核" clearable>
                    <el-option label="请选择字典生成" value=""/>
                  </el-select>
                </el-form-item>

                                                                                                  <el-form-item label="审核人" prop="auditUser">
                  <el-input
                      v-model="queryParams.auditUser"
                      placeholder="请输入审核人"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                  <el-form-item label="审核时间" prop="auditTime">
                  <el-date-picker clearable
                                  v-model="queryParams.auditTime"
                                  type="date"
                                  value-format="YYYY-MM-DD"
                                  placeholder="请选择审核时间">
                  </el-date-picker>
                </el-form-item>
                                                                                                  <el-form-item label="审核状态：0审核未通过1审核通过" prop="auditStatus">
                  <el-select v-model="queryParams.auditStatus" placeholder="请选择审核状态：0审核未通过1审核通过" clearable>
                    <el-option label="请选择字典生成" value=""/>
                  </el-select>
                </el-form-item>

                                                                                                  <el-form-item label="审核意见" prop="auditComment">
                  <el-input
                      v-model="queryParams.auditComment"
                      placeholder="请输入审核意见"
                      clearable
                      @keyup.enter="handleQuery"
                  />
                </el-form-item>
                                                                                                                  <el-form-item label="是否生成发货单1是0否" prop="deliveryFlag">
                  <el-input
                      v-model="queryParams.deliveryFlag"
                      placeholder="请输入是否生成发货单1是0否"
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
          v-hasPermi="['sale:contract:add']"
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
          v-hasPermi="['sale:contract:edit']"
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
          v-hasPermi="['sale:contract:remove']"
      >删除
      </el-button>
    </el-col>
    <el-col :span="1.5">
      <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['sale:contract:export']"
      >导出
      </el-button>
    </el-col>
    <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
  </el-row>

  <el-table v-loading="loading" :data="contractList" @selection-change="handleSelectionChange">
    <el-table-column type="selection" width="55" align="center"/>
                                                <el-table-column label="编号" align="center" prop="id"/>
                                                          <el-table-column label="合同编号" align="center" prop="contractNo"/>
                                                          <el-table-column label="订单id" align="center" prop="orderId"/>
                                                          <el-table-column label="订单编号" align="center" prop="orderNo"/>
                                                          <el-table-column label="业务员" align="center" prop="workStaff"/>
                                                          <el-table-column label="客户id" align="center" prop="customerId"/>
                                                          <el-table-column label="交货日期" align="center" prop="deliveryDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.deliveryDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="收货地址" align="center" prop="address"/>
                                                          <el-table-column label="联系人" align="center" prop="contact"/>
                                                          <el-table-column label="联系电话" align="center" prop="contactTel"/>
                                                          <el-table-column label="送货方式" align="center" prop="deliveryType"/>
                                                          <el-table-column label="合同金额" align="center" prop="contractAmount"/>
                                                          <el-table-column label="签订日期" align="center" prop="signDate" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.signDate, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="申请人" align="center" prop="applyUser"/>
                                                          <el-table-column label="申请时间" align="center" prop="applyTime" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="申请状态：0未提交1待审核2已审核" align="center" prop="applyStatus"/>
                                                          <el-table-column label="审核人" align="center" prop="auditUser"/>
                                                          <el-table-column label="审核时间" align="center" prop="auditTime" width="180">
              <template #default="scope">
                <span>{{ parseTime(scope.row.auditTime, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
                                                          <el-table-column label="审核状态：0审核未通过1审核通过" align="center" prop="auditStatus"/>
                                                          <el-table-column label="审核意见" align="center" prop="auditComment"/>
                                                          <el-table-column label="备注" align="center" prop="remark"/>
                                                          <el-table-column label="是否生成发货单1是0否" align="center" prop="deliveryFlag"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
      <template #default="scope">
        <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)"
                   v-hasPermi="['sale:contract:edit']">修改
        </el-button>
        <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
                   v-hasPermi="['sale:contract:remove']">删除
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

  <!-- 添加或修改销售合同对话框 -->
  <el-dialog :title="title" v-model="open" width="1000px" append-to-body>
    <el-form ref="contractRef" :model="form" :rules="rules" label-width="80px">
                                                                                                                                          <el-form-item label="合同编号" prop="contractNo">
                        <el-input v-model="form.contractNo" placeholder="请输入合同编号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="订单id" prop="orderId">
                        <el-input v-model="form.orderId" placeholder="请输入订单id"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="订单编号" prop="orderNo">
                        <el-input v-model="form.orderNo" placeholder="请输入订单编号"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="业务员" prop="workStaff">
                        <el-input v-model="form.workStaff" placeholder="请输入业务员"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="客户id" prop="customerId">
                        <el-input v-model="form.customerId" placeholder="请输入客户id"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="交货日期" prop="deliveryDate">
                        <el-date-picker clearable
                                        v-model="form.deliveryDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择交货日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="收货地址" prop="address">
                        <el-input v-model="form.address" placeholder="请输入收货地址"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="联系人" prop="contact">
                        <el-input v-model="form.contact" placeholder="请输入联系人"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="联系电话" prop="contactTel">
                        <el-input v-model="form.contactTel" placeholder="请输入联系电话"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="送货方式" prop="deliveryType">
                        <el-select v-model="form.deliveryType" placeholder="请选择送货方式">
                          <el-option label="请选择字典生成" value=""/>
                        </el-select>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="合同金额" prop="contractAmount">
                        <el-input v-model="form.contractAmount" placeholder="请输入合同金额"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="签订日期" prop="signDate">
                        <el-date-picker clearable
                                        v-model="form.signDate"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择签订日期">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="申请人" prop="applyUser">
                        <el-input v-model="form.applyUser" placeholder="请输入申请人"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="申请时间" prop="applyTime">
                        <el-date-picker clearable
                                        v-model="form.applyTime"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择申请时间">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="申请状态：0未提交1待审核2已审核" prop="applyStatus">
                        <el-radio-group v-model="form.applyStatus">
                          <el-radio label="1">请选择字典生成</el-radio>
                        </el-radio-group>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="审核人" prop="auditUser">
                        <el-input v-model="form.auditUser" placeholder="请输入审核人"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="审核时间" prop="auditTime">
                        <el-date-picker clearable
                                        v-model="form.auditTime"
                                        type="date"
                                        value-format="YYYY-MM-DD"
                                        placeholder="请选择审核时间">
                        </el-date-picker>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="审核状态：0审核未通过1审核通过" prop="auditStatus">
                        <el-radio-group v-model="form.auditStatus">
                          <el-radio label="1">请选择字典生成</el-radio>
                        </el-radio-group>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="审核意见" prop="auditComment">
                        <el-input v-model="form.auditComment" placeholder="请输入审核意见"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" placeholder="请输入备注"/>
                      </el-form-item>
                                                                                                                                                                      <el-form-item label="是否生成发货单1是0否" prop="deliveryFlag">
                        <el-input v-model="form.deliveryFlag" placeholder="请输入是否生成发货单1是0否"/>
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

<script setup name="Contract">
  import { listContract, getContract, delContract, addContract, updateContract, exportContract } from "@/api/sale/contract";
  import {  ElMessageBox } from 'element-plus'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              const {proxy} = getCurrentInstance();

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                          

                                                                                                                                                                                                                                                                                                                                                                                        
  const contractList = ref([]);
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
                                                            contractNo: null,                                                    orderId: null,                                                    orderNo: null,                                                    workStaff: null,                                                    customerId: null,                                                    deliveryDate: null,                                                    address: null,                                                    contact: null,                                                    contactTel: null,                                                    deliveryType: null,                                                    contractAmount: null,                                                    signDate: null,                                                    applyUser: null,                                                    applyTime: null,                                                    applyStatus: null,                                                    auditUser: null,                                                    auditTime: null,                                                    auditStatus: null,                                                    auditComment: null,                                                                        deliveryFlag: null                        },
    rules: {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
  });

  const {queryParams, form, rules} = toRefs(data);

  /** 查询销售合同列表 */
  function getList() {
    loading.value = true;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                listContract(queryParams.value).then(response => {
            contractList.value = response.rows;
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
                                        id: null,                                                    contractNo: null,                                                    orderId: null,                                                    orderNo: null,                                                    workStaff: null,                                                    customerId: null,                                                    deliveryDate: null,                                                    address: null,                                                    contact: null,                                                    contactTel: null,                                                    deliveryType: null,                                                    contractAmount: null,                                                    signDate: null,                                                    applyUser: null,                                                    applyTime: null,                                                    applyStatus: null,                                                    auditUser: null,                                                    auditTime: null,                                                    auditStatus: null,                                                    auditComment: null,                                                    remark: null,                                                    deliveryFlag: null                        };
          proxy.resetForm("contractRef");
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
    title.value = "添加销售合同";
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const _id = row.id || ids.value
    getContract(_id).then(response => {
      form.value = response.data;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                              open.value = true;
      title.value = "修改销售合同";
    });
  }

  function submitForm() {
    proxy.$refs["contractRef"].validate(valid => {
      if (valid) {
                                                                                                                                                                                                                                                                                                                                                                                        if (form.value.id != null) {
          updateContract(form.value).then(response => {
            proxy.$modal.msgSuccess("修改成功");
            open.value = false;
            getList();
          });
        } else {
          addContract(form.value).then(response => {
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
      return delContract(_ids);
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
    }).then(function () {
      return exportContract(val).then(res=>{
        proxy.download(res.msg);
      });
    })
  }

  getList();


</script>
