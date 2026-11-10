<template>
	<div class="app-container">
		<!-- ① 顶部搜索区：设备名称 + 日期范围 + 搜索/重置 -->
		<el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
			label-width="68px">
			<el-form-item label="设备名称" prop="equipmentName">
				<el-input v-model="queryParams.equipmentName" placeholder="请输入设备名称" clearable
					@keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item label="生产日期">
				<!-- 日期范围，value-format 必须是 YYYY-MM-DD（dayjs 大小写敏感，写 yyyy 会拿到字面量） -->
				<el-date-picker v-model="daterangeProductDate" style="width: 240px" value-format="YYYY-MM-DD"
					type="daterange" range-separator="-" start-placeholder="开始日期"
					end-placeholder="结束日期"></el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<!-- ② 数据表格：题目要求的 6 列，字段名必须和后端实体一致 -->
		<!--
			说明：源视图 v_mes_equipment_power_detail 里存在缺值数据
			（equipment_name 为空、power_consume 为空），直接显示会是一片空白，
			所以这里用 #default 插槽做空值兜底，统一显示为 "-"，不影响真实有值的数据。
		-->
		<el-table v-loading="loading" :data="reportList">
			<el-table-column label="设备名称" align="center" prop="equipmentName">
				<template #default="scope">
					<span>{{ scope.row.equipmentName || '-' }}</span>
				</template>
			</el-table-column>
			<el-table-column label="已产数量" align="center" prop="productQuantity" />
			<el-table-column label="单位耗电量" align="center" prop="powerConsume">
				<template #default="scope">
					<span>{{ scope.row.powerConsume === null || scope.row.powerConsume === undefined ? '-' : scope.row.powerConsume }}</span>
				</template>
			</el-table-column>
			<el-table-column label="总耗电量" align="center" prop="totalPowerConsume" />
			<el-table-column label="单位碳排放" align="center" prop="carbonEmission">
				<template #default="scope">
					<!-- 单位耗电量本身为空时，算出来的 0 是假数据，显示 "-" 更准确 -->
					<span>{{ scope.row.powerConsume === null || scope.row.powerConsume === undefined ? '-' : scope.row.carbonEmission }}</span>
				</template>
			</el-table-column>
			<el-table-column label="总碳排放" align="center" prop="totalCarbonEmission" />
		</el-table>

		<!-- ③ 分页：Vue3 用 v-model:page / v-model:limit，不能再写 .sync -->
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
	</div>
</template>

<script>
	import {
		listEquipmentPowerReport
	} from '@/api/carbonReport/equipmentPowerReport';

	export default {
		name: "EquipmentPowerReport",
		data() {
			return {
				// 遮罩层
				loading: true,
				// 显示搜索条件
				showSearch: true,
				// 总条数
				total: 0,
				// 表格数据
				reportList: [],
				// 日期范围（数组：[开始日期, 结束日期]）
				daterangeProductDate: [],
				// 查询参数
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					equipmentName: null
				}
			};
		},
		created() {
			this.getList();
		},
		methods: {
			/** 查询设备能耗数据采集列表 */
			getList() {
				this.loading = true;
				// 每次查询前先清空，避免上一次的日期条件残留
				this.queryParams.params = {};
				if (null != this.daterangeProductDate && '' != this.daterangeProductDate) {
					// 后端 Mapper 取的是 params.beginProductDate / params.endProductDate
					this.queryParams.params["beginProductDate"] = this.daterangeProductDate[0];
					// 结束日期补到 23:59:59，否则当天的数据查不全（product_date 是 datetime）
					if (this.daterangeProductDate[1]) {
						this.queryParams.params["endProductDate"] = this.daterangeProductDate[1] + ' 23:59:59';
					}
				}
				listEquipmentPowerReport(this.queryParams).then(response => {
					this.reportList = response.rows;
					this.total = response.total;
					this.loading = false;
				});
			},
			/** 搜索按钮操作 */
			handleQuery() {
				// 回到第一页再查，否则在第 3 页搜索可能查到空数据
				this.queryParams.pageNum = 1;
				this.getList();
			},
			/** 重置按钮操作：清空输入框 + 清空日期 + 重新查询 */
			resetQuery() {
				this.daterangeProductDate = [];
				this.resetForm("queryForm");
				this.handleQuery();
			}
		}
	};
</script>
