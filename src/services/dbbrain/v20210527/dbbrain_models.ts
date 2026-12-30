/*
 * Copyright (c) 2018 Tencent. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/**
 * 库空间时序数据
 */
export interface SchemaSpaceTimeSeries {
  /**
   * 库名
   */
  TableSchema?: string
  /**
   * 单位时间间隔内的空间指标数据。
   */
  SeriesData?: MonitorMetricSeriesData
}

/**
 * DescribeUserAutonomyProfile请求参数结构体
 */
export interface DescribeUserAutonomyProfileRequest {
  /**
   * 配置类型，为需要配置的功能枚举值，目前包含一下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置）。
   */
  ProfileType: string
  /**
   * 实列ID。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * DescribeMetricTopProxies返回参数结构体
 */
export interface DescribeMetricTopProxiesResponse {
  /**
   * 命令列表
   */
  Data?: Array<RedisMetricTopProxiesData>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBlockingTrend请求参数结构体
 */
export interface DescribeBlockingTrendRequest {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，固定为sqlserver。</p>
   */
  Product: string
  /**
   * <p>查询起始时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss。必须在最近 30 天内，否则返回 InvalidParameterValue。</p>
   */
  StartTime: string
  /**
   * <p>查询结束时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss，需大于 StartTime。单次查询跨度必须 ≤ 7 天（Trend 走 Druid 原生聚合，跨度比明细类接口更宽泛），否则返回 InvalidParameterValue。</p>
   */
  EndTime: string
}

/**
 * CancelDBAutonomyAction返回参数结构体
 */
export interface CancelDBAutonomyActionResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserAutonomyProfile返回参数结构体
 */
export interface DescribeUserAutonomyProfileResponse {
  /**
   * 配置类型，为需要配置的功能枚举值，目前包含一下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置）。
   */
  ProfileType?: string
  /**
   * 更新时间。
   */
  UpdateTime?: string
  /**
   * 自治用户配置。
   */
  ProfileInfo?: AutonomyUserProfileInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDBDiagReportTask请求参数结构体
 */
export interface CreateDBDiagReportTaskRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。TDSQL MySQL数据库类型，实例ID应填写为“实例ID&amp;分片ID”的格式。</p>
   */
  InstanceId: string
  /**
   * <p>开始时间，如“2020-11-08T14:00:00+08:00”。</p>
   */
  StartTime: string
  /**
   * <p>结束时间，如“2020-11-09T14:00:00+08:00”。</p>
   */
  EndTime: string
  /**
   * <p>是否发送邮件: 0 - 否，1 - 是。</p>
   */
  SendMailFlag: number
  /**
   * <p>接收邮件的联系人ID数组。</p>
   */
  ContactPerson?: Array<number | bigint>
  /**
   * <p>接收邮件的联系组ID数组。</p>
   */
  ContactGroup?: Array<number | bigint>
  /**
   * <p>服务产品类型，支持值：&quot;mysql&quot; - 云数据库 MySQL；&quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL，&quot;redis&quot; - 云数据库 Redis，&quot;mongodb&quot; - 云数据库 MongoDB，&quot;mariadb&quot; - 云数据库 MariaDB，&quot;dcdb&quot; - 云数据库 TDSQL MySQL，默认为&quot;mysql&quot;。</p>
   */
  Product?: string
}

/**
 * DescribeIndexRecommendAggregationSlowLogs请求参数结构体
 */
export interface DescribeIndexRecommendAggregationSlowLogsRequest {
  /**
   * 服务产品类型，支持值包括："mongodb" - 云数据库 。
   */
  Product: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 数据库名称。
   */
  Db: string
  /**
   * 表名。
   */
  Collection: string
  /**
   * 签名。这个值是 [DescribeIndexRecommendInfo](https://cloud.tencent.com/document/product/1130/98911) 接口返回
   */
  Signs: Array<string>
}

/**
 * CreateSecurityAuditLogExportTask请求参数结构体
 */
export interface CreateSecurityAuditLogExportTaskRequest {
  /**
   * 安全审计组Id。
   */
  SecAuditGroupId: string
  /**
   * 导出日志开始时间，例如2020-12-28 00:00:00。
   */
  StartTime: string
  /**
   * 导出日志结束时间，例如2020-12-28 01:00:00。
   */
  EndTime: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL。
   */
  Product: string
  /**
   * 日志风险等级列表，支持值包括：0 无风险；1 低风险；2 中风险；3 高风险。
   */
  DangerLevels?: Array<number | bigint>
}

/**
 * DescribeDBDiagEvent返回参数结构体
 */
export interface DescribeDBDiagEventResponse {
  /**
   * 诊断项。
   */
  DiagItem?: string
  /**
   * 诊断类型。支持值包括"高危账号","自增键耗尽","连接性检查","CPU利用率","死锁","全表扫描","高并发/压力请求","预编译语句过多","内存利用率","Metadata lock","磁盘超限","内存超限","只读锁","只读实例剔除","行锁","活跃会话","慢SQL","数据库快照","磁盘空间利用率","执行计划变化","主从切换","Table open cache命中率低","大表","事务未提交","事务导致复制延迟"等。
   */
  DiagType?: string
  /**
   * 事件 ID 。
   */
  EventId?: number
  /**
   * 诊断事件详情，若无附加解释信息则输出为空。
   */
  Explanation?: string
  /**
   * 诊断概要。
   */
  Outline?: string
  /**
   * 诊断出的问题。
   */
  Problem?: string
  /**
   * 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。
   */
  Severity?: number
  /**
   * 开始时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  StartTime?: string
  /**
   * 诊断建议，若无建议则输出为空。
   */
  Suggestions?: string
  /**
   * 保留字段。
   */
  Metric?: string
  /**
   * 结束时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  EndTime?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostgreSQL 产品空间对象项（单表明细）。字段语义与 MySQL 不同：使用 pg_relation_size / pg_total_relation_size 等 PG 特有指标。
 */
export interface PostgresSpaceObjectItem {
  /**
   * <p>数据库名（PostgreSQL 顶层 catalog）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableCatalog?: string
  /**
   * <p>Schema 名（Level=TABLE 时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableSchema?: string
  /**
   * <p>表名（Level=TABLE 时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>表状态（仅单表查询 DescribeTableSpaceDataV2 返回；取值：-1 表示库表最新一次采集不到或实例超限不拉取，0 正在拉取，1 拉取完成；该字段仅针对实例级别）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableStatus?: number
  /**
   * <p>表本身大小（MB），对应 pg_relation_size。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RelationSize?: number
  /**
   * <p>表数据大小（MB），含 TOAST 但不含索引，对应 pg_table_size。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableSize?: number
  /**
   * <p>索引大小（MB），对应 pg_indexes_size。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexSize?: number
  /**
   * <p>总大小（MB），含数据、索引、TOAST，对应 pg_total_relation_size。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalRelationSize?: number
  /**
   * <p>表膨胀率（PostgreSQL 特有指标）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableBloat?: number
  /**
   * <p>表行数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableRows?: number
}

/**
 * AddUserContact返回参数结构体
 */
export interface AddUserContactResponse {
  /**
   * 添加成功的联系人id。
   */
  Id?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisTopBigKeys返回参数结构体
 */
export interface DescribeRedisTopBigKeysResponse {
  /**
   * top key列表。
   */
  TopKeys?: Array<RedisKeySpaceData>
  /**
   * 采集时间戳（秒）。
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 阻塞树节点，表示一个被阻塞会话。若该会话又阻塞了其它会话，则通过children递归表达。
 */
export interface BlockingChainNode {
  /**
   * <p>被阻塞会话 ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedSessionId?: number
  /**
   * <p>被阻塞会话事务ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedTransactionId?: number
  /**
   * <p>被阻塞会话等待时长（毫秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedWaitTimeMs?: number
  /**
   * <p>被阻塞会话正在等待的锁模式（SQL Server原生lock_mode枚举，常见取值：S、U、X、IS、IU、IX、SIU、SIX、UIX、Sch-S、Sch-M）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedLockMode?: string
  /**
   * <p>被阻塞会话等待资源。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedWaitResource?: string
  /**
   * <p>被阻塞会话数据库用户。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedLoginName?: string
  /**
   * <p>被阻塞会话客户端主机。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedHostName?: string
  /**
   * <p>被阻塞会话客户端应用名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedClientApp?: string
  /**
   * <p>被阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status 文本），常见取值：running / sleeping / suspended / background。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedStatus?: string
  /**
   * <p>被阻塞会话事务隔离级别（SQL Server 原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedIsolationLevel?: string
  /**
   * <p>被阻塞会话当前显式事务名（XEvent transactionname）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedTransactionName?: string
  /**
   * <p>被阻塞会话当前显式事务嵌套层数（XEvent trancount）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedTranCount?: number
  /**
   * <p>被阻塞会话显式事务 BEGIN TRAN 时刻（XEvent lasttranstarted，SQL Server 服务端本地时区的 ISO 8601 字符串，无时区后缀）。多语句事务场景下比 lastbatchstarted 更稳定。咨视值 1900-01-01T00:00:00 表示未知。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedLastTranStarted?: string
  /**
   * <p>被阻塞会话正在执行的 SQL 原文（对应 DBCC INPUTBUFFER 返回内容，单条最长 16KB，超长截断）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedInputBuffer?: string
  /**
   * <p>被阻塞SQL归一化模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedSqlTemplate?: string
  /**
   * <p>被阻塞SQL模板MD5。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedSqlMd5?: string
  /**
   * <p>根因分类（继承自所属报告的rootCause）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RootCause?: string
  /**
   * <p>本节点上报事件时间（__time），格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReportTime?: string
  /**
   * <p>本节点又阻塞的下级会话（可能为空）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Children?: Array<BlockingChainNode>
}

/**
 * Proxy 层审计日志单条明细。字段由 DruidCommonUtil#changeLogsTdsqlProxy 和 BusinessCodeUtils 固定输出。
 */
export interface AuditProxyLogItem {
  /**
   * <p>SQL 执行时间点（格式化字符串，yyyy-MM-dd HH:mm:ss）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: string
  /**
   * <p>集群 ID（dcdb/mariadb 集群标识，与 InstanceId 相同）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>影响行数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AffectRows?: number
  /**
   * <p>是否自动提交。1 表示开启，0 表示关闭。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Autocommit?: string
  /**
   * <p>MySQL 网络协议命令类型（如 COM_QUERY、COM_CONNECT 等）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ComType?: string
  /**
   * <p>新建连接耗时。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ConnTc?: number
  /**
   * <p>后端 DB 实例地址（多个用英文逗号分隔）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DBHost?: string
  /**
   * <p>SQL 执行所在的数据库名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DBName?: string
  /**
   * <p>SQL 执行返回的错误码，0 表示成功。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCode?: string
  /**
   * <p>错误信息。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrInfo?: string
  /**
   * <p>SQL 执行耗时（微秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecTime?: number
  /**
   * <p>请求结束后仍占用的连接数（非事务请求通常为 0）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HoldConns?: string
  /**
   * <p>客户端来源 IP。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * <p>是否开启全局一致性读（0 否、1 是）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Mc?: string
  /**
   * <p>SQL 开始时间（微秒精度中的微秒部分）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlStartTimeUs?: number
  /**
   * <p>本次请求新建的连接数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NewConnNum?: number
  /**
   * <p>Proxy 代理节点地址。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyHost?: string
  /**
   * <p>Proxy ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyId?: string
  /**
   * <p>查询 ID（用于关联查询）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryId?: string
  /**
   * <p>返回行数（扫描结果集行数）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SentRows?: number
  /**
   * <p>是否为 Proxy 改写后的查询：0 原始查询，1 改写后查询。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Splited?: number
  /**
   * <p>执行的 SQL 语句原文。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sql?: string
  /**
   * <p>SQL 模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTemplate?: string
  /**
   * <p>SQL 模板 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTemplateId?: string
  /**
   * <p>SQL 类型（如 Select、Insert、Create、Login、Set 等）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlType?: string
  /**
   * <p>涉及的表（多表以英文逗号分隔）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tables?: string
  /**
   * <p>线程 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThreadId?: string
  /**
   * <p>SQL 开始时间（毫秒级时间戳）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlStartTime?: number
  /**
   * <p>执行 SQL 的数据库用户名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * <p>客户端连接的 HostPort。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HostPort?: string
  /**
   * <p>Proxy 节点处理线程 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyThread?: string
  /**
   * <p>后端 DB Host 数量。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DbHostNum?: string
  /**
   * <p>业务码（由业务侧 SQL 注释中 i/o/p 等 KV 提取）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessCode?: string
  /**
   * <p>业务标签（根据业务码后置补齐）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessTag?: string
}

/**
 * DescribeAuditInstanceList返回参数结构体
 */
export interface DescribeAuditInstanceListResponse {
  /**
   * 符合条件的实例个数。
   */
  TotalCount?: number
  /**
   * 实例详情。
   */
  Items?: Array<AuditInstance>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBlockingLockTree返回参数结构体
 */
export interface DescribeBlockingLockTreeResponse {
  /**
   * <p>阻塞树列表（同一 MonitorLoop 下可能存在多棵独立阻塞树，按链路影响时长倒序）。若按 BlockingTime 定位时未找到附近 MonitorLoop，返回空列表。</p>
   */
  Items?: Array<BlockingChainTree>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyUserAutonomyProfile返回参数结构体
 */
export interface ModifyUserAutonomyProfileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 统计分析维度下的统计数据详情。
 */
export interface StatisticDataInfo {
  /**
   * 统计维度的值。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * 平均时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeAvg?: number
  /**
   * 总时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSum?: number
  /**
   * 数量。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
}

/**
 * UpdateMonitorSwitch请求参数结构体
 */
export interface UpdateMonitorSwitchRequest {
  /**
   * 停止或重连Agent实例，支持值包括："on" - 重连实例， "off" - 停止实例。
   */
  Switch: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，仅支持 "dbbrain-mysql" - 自建MySQL。
   */
  Product: string
}

/**
 * DescribeRedisSlowLogTopSqls请求参数结构体
 */
export interface DescribeRedisSlowLogTopSqlsRequest {
  /**
   * 实例 ID 。
   */
  InstanceId: string
  /**
   * 开始时间，如“2019-09-10 12:13:14”。
   */
  StartTime: string
  /**
   * 截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。
   */
  EndTime: string
  /**
   * 服务产品类型，支持值： "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * Redis Proxy节点ID。
   */
  InstanceProxyId?: string
  /**
   * 排序键，支持ExecTimes,QueryTime,QueryTimeMax,QueryTimeAvg等排序键，默认为QueryTime。
   */
  SortBy?: string
  /**
   * 排序方式，支持ASC（升序）以及DESC（降序），默认为DESC。
   */
  OrderBy?: string
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
}

/**
 * MySQL 系列产品（mysql/cynosdb/tdstore/dcdb/mariadb）的会话列表结果。
 */
export interface MysqlProcessResult {
  /**
   * <p>实时线程列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessList?: Array<MySqlProcessItem>
  /**
   * <p>SQL 会话统计信息。仅当请求参数中包含 StatDimensions 时可能返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Statistics?: Array<ProcessStatisticInfo>
  /**
   * <p>会话统计信息（仅在请求中 Statistics=true 时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessStatistics?: ProcessStatistics
}

/**
 * DescribeTopSpaceTables返回参数结构体
 */
export interface DescribeTopSpaceTablesResponse {
  /**
   * 返回的Top表空间统计信息列表。
   */
  TopSpaceTables?: Array<TableSpaceData>
  /**
   * 采集表空间数据的时间戳（秒）。
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatabaseAutonomyStatus请求参数结构体
 */
export interface DescribeDatabaseAutonomyStatusRequest {
  /**
   * <p>实例 ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型。取值：mongodb（云数据库 MongoDB）。</p>
   */
  Product: string
  /**
   * <p>自治功能类型。取值：AutoIndexAdvice（索引推荐）。</p>
   */
  Type: string
}

/**
 * DescribeSqlExplainV2请求参数结构体
 */
export interface DescribeSqlExplainV2Request {
  /**
   * <p>服务产品类型。取值：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、dcdb（TDSQL MySQL 版）、mariadb（TDSQL MariaDB 版）、tdstore、 sqlserver。</p>
   */
  Product: string
  /**
   * <p>待分析的 SQL 语句。仅支持单条 SELECT 语句；若以 EXPLAIN 开头会自动剥离 EXPLAIN 前缀后分析。最大 4096 字符。</p>
   */
  SqlText: string
  /**
   * <p>实例 ID。MySQL: cdb-xxxxxxx，TDSQL-C: cynosdbmysql-ins-xxxxxxx，MariaDB: tdsql-xxxxx，TDSQL-MySQL： '集群id&amp;分片id',如果TDSQL-MySQL数据库类型同时传入了集群id则instanceId字段只需要传入分片id。最大 64 字符。与 ClusterId 至少需传入其一。</p>
   */
  InstanceId?: string
  /**
   * <p>数据库名。可选，但建议填写；为空时按当前 SQL 上下文执行,会使用默认数据库兜底执行，如果SqlText采用的全限定名的库表字段，则当前schema可以不填写。最大 64 字符。</p>
   */
  Schema?: string
  /**
   * <p>集群 ID。仅 TDSQL-MySQL时使用，与 InstanceId 至少需传入其一。最大 64 字符。</p>
   */
  ClusterId?: string
  /**
   * <p>是否输出可视化执行树</p><p>默认值：false</p>
   */
  Visual?: boolean
}

/**
 * 单位时间间隔内的慢日志统计
 */
export interface TimeSlice {
  /**
   * 总数
   */
  Count: number
  /**
   * 统计开始时间
   */
  Timestamp: number
}

/**
 * DescribeBlockingLogs请求参数结构体
 */
export interface DescribeBlockingLogsRequest {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，固定为sqlserver。</p>
   */
  Product: string
  /**
   * <p>查询起始时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss。必须在最近 30 天内，否则返回 InvalidParameterValue。</p>
   */
  StartTime: string
  /**
   * <p>查询结束时间（服务端时区 UTC+8），格式：yyyy-MM-dd HH:mm:ss，需大于 StartTime。单次查询跨度必须 ≤ 1 天（24 小时），否则返回 InvalidParameterValue。大跨度趋势场景请改用 DescribeBlockingTrend。</p>
   */
  EndTime: string
  /**
   * <p>根因过滤（可选），支持：C1_LONG_QUERY=长事务查询持锁；C2_SLEEP_UNCOMMITTED=sleeping会话持未提交事务；C3_LOCK_ESCALATION=锁升级；C4_HIGH_CONCURRENCY=高并发争用；C5_INDEX_MISS=索引缺失导致大范围锁；C6_ORPHAN_TRAN=孤儿事务。</p>
   */
  RootCause?: string
  /**
   * <p>头SQL（blocker）MD5过滤（可选）。</p>
   */
  BlockingSqlMd5?: string
  /**
   * <p>被阻塞SQL（blocked）MD5过滤（可选）。</p>
   */
  BlockedSqlMd5?: string
  /**
   * <p>数据库名列表过滤（可选），按阻塞事件所在数据库名过滤；列表内任意匹配即命中，最多50项。多库实例场景下推荐用本字段定位阻塞所在库。</p>
   */
  DatabaseNames?: Array<string>
  /**
   * <p>头阻塞会话 ID（SPID）列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockingSessionIds?: Array<number | bigint>
  /**
   * <p>被阻塞会话 ID（SPID）列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockedSessionIds?: Array<number | bigint>
  /**
   * <p>头阻塞登录名列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockingLoginNames?: Array<string>
  /**
   * <p>被阻塞登录名列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockedLoginNames?: Array<string>
  /**
   * <p>头阻塞客户端主机列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockingHostNames?: Array<string>
  /**
   * <p>被阻塞客户端主机列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockedHostNames?: Array<string>
  /**
   * <p>头阻塞客户端应用列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockingClientApps?: Array<string>
  /**
   * <p>被阻塞客户端应用列表过滤（可选），列表内任意匹配即命中，最多50项。</p>
   */
  BlockedClientApps?: Array<string>
  /**
   * <p>被阻塞方等待锁模式列表过滤（可选），SQL Server原生lock_mode枚举，常见取值（非穷尽）：S、U、X、IS、IU、IX、SIU、SIX、UIX、Sch-S、Sch-M；serializable隔离级别下还可能出现RangeS-S / RangeS-U / RangeX-X / RangeI-N系列。列表内任意匹配即命中，最多50项。</p>
   */
  BlockedLockModes?: Array<string>
  /**
   * <p>被阻塞方等待时长下限（毫秒，含），用于筛选慢阻塞（可选）。</p>
   */
  DurationMsMin?: number
  /**
   * <p>被阻塞方等待时长上限（毫秒，含），用于筛选阻塞时长不超过某值的记录（可选）。</p>
   */
  DurationMsMax?: number
  /**
   * <p>排序字段（可选），支持reportTime（按明细行上报时间，默认）/ durationMs（按链路阻塞时长）/ blockedWaitTimeMs（按被阻塞方等待时长）/ blockingWaitTimeMs（按头阻塞自身等待时长）。</p>
   */
  OrderBy?: string
  /**
   * <p>排序方向（可选），支持desc（默认，倒序）/ asc（正序）。</p>
   */
  OrderDirection?: string
  /**
   * <p>返回条数上限，默认20，最大100。</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认 0。</p>
   */
  Offset?: number
  /**
   * <p>是否返回原始 blocked_process_report XML（可选，默认 false 不返回）。该字段体积较大（KB 级起步，含完整执行计划/等待链/死锁明细等原始上下文），常规列表展示不需要，仅在需要查看完整 XML 现场（如线下诊断、离线分析）时将本参数置为 true 按需拉取。</p>
   */
  WithXml?: boolean
}

/**
 * ModifyDiagDBInstanceConf请求参数结构体
 */
export interface ModifyDiagDBInstanceConfRequest {
  /**
   * 实例配置，包括巡检、概览开关等。
   */
  InstanceConfs: InstanceConfs
  /**
   * 生效实例地域，固定为"All"，代表全地域。
   */
  Regions: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，"redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 指定更改巡检状态的实例ID。
可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。

   */
  InstanceIds?: Array<string>
}

/**
 * DescribeSecurityAuditLogDownloadUrls请求参数结构体
 */
export interface DescribeSecurityAuditLogDownloadUrlsRequest {
  /**
   * 安全审计组Id。
   */
  SecAuditGroupId: string
  /**
   * 异步任务Id。
   */
  AsyncRequestId: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL。
   */
  Product: string
}

/**
 * 关系型数据库线程
 */
export interface MySqlProcess {
  /**
   * 线程ID。
   */
  ID?: string
  /**
   * 线程的操作账号名。
   */
  User?: string
  /**
   * 线程的操作主机地址。
   */
  Host?: string
  /**
   * 线程的操作数据库。
   */
  DB?: string
  /**
   * 线程的操作状态。包含以下枚举值：Sending data​-线程正在处理查询结果， ​Sorting result​-线程正在对查询结果进行排序​，Creating tmp table​-线程正在创建临时表，Altering table​-线程正在执行表结构变更，Updating-线程执行更新中。
   */
  State?: string
  /**
   * 线程的执行类型。包含以下枚举值：Sleep-线程处于空闲状态，Query-线程正在执行一个查询，Connect-从服务器连接到主服务器，Execute-线程正在执行预处理语句。
   */
  Command?: string
  /**
   * 线程的操作时长，单位秒。
   */
  Time?: string
  /**
   * 线程的操作语句。
   */
  Info?: string
  /**
   * sql类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlType?: string
}

/**
 * DescribeInterfaceEncryptKeyV2请求参数结构体
 */
export type DescribeInterfaceEncryptKeyV2Request = null

/**
 * DescribeDBInstances请求参数结构体
 */
export interface DescribeDBInstancesRequest {
  /**
   * <p>实例ID列表，最多支持100个。支持多种数据库产品的实例ID，系统会根据实例ID前缀自动识别产品类型。</p>
   */
  InstanceIds: Array<string>
}

/**
 * CreateMailProfile返回参数结构体
 */
export interface CreateMailProfileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateIgnoreDiagRecord返回参数结构体
 */
export interface CreateIgnoreDiagRecordResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例详细信息
 */
export interface AuditInstance {
  /**
   * 审计状态，已开通审计为：YES，未开通审计为：ON。
   */
  AuditStatus?: string
  /**
   * 审计日志大小，为兼容老版本用。
   */
  BillingAmount?: number
  /**
   * 计费确认状态，0-未确认；1-已确认。
   */
  BillingConfirmed?: number
  /**
   * 低频存储时长。
   */
  ColdLogExpireDay?: number
  /**
   * 低频日志存储量单位MB。
   */
  ColdLogSize?: number
  /**
   * 高频日志存储天数。
   */
  HotLogExpireDay?: number
  /**
   * 高频日志存储量，单位MB。
   */
  HotLogSize?: number
  /**
   * 实例Id。
   */
  InstanceId?: string
  /**
   * 日志保存总天数，为高频存储时长+低频存储时长。
   */
  LogExpireDay?: number
  /**
   * 实例创建时间。
   */
  CreateTime?: string
  /**
   * 实例详细信息。
   */
  InstanceInfo?: AuditInstanceInfo
}

/**
 * 推荐的索引
 */
export interface IndexesToBuild {
  /**
   * 索引id，唯一标识一个索引。
   */
  Id?: number
  /**
   * 创建索引命令。
   */
  IndexCommand?: string
  /**
   * 索引字符串。
   */
  IndexStr?: string
  /**
   * 优化级别，1-4，优先级从高到低。
   */
  Level?: number
  /**
   * 索引得分。
   */
  Score?: number
  /**
   * 签名。
   */
  Signs?: Array<string>
  /**
   * 0-待创建；1-创建中。
   */
  Status?: number
}

/**
 * SQL 模板维度的会话统计项。
 */
export interface SqlTplStatItem {
  /**
   * <p>SQL模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTpl?: string
  /**
   * <p>SQL类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlType?: string
  /**
   * <p>SQL示例。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlExample?: string
  /**
   * <p>Schema示例。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SchemaExample?: string
  /**
   * <p>总数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * <p>活跃数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Running?: number
  /**
   * <p>总执行时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSum?: number
  /**
   * <p>最大执行时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeMax?: number
  /**
   * <p>平均执行时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeAvg?: number
}

/**
 * CreateDBDiagReportUrl返回参数结构体
 */
export interface CreateDBDiagReportUrlResponse {
  /**
   * 健康报告浏览地址。
   */
  ReportUrl?: string
  /**
   * 健康报告浏览地址到期时间戳（秒）。
   */
  ExpireTime?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDBDiagReportTasks返回参数结构体
 */
export interface DeleteDBDiagReportTasksResponse {
  /**
   * 任务删除状态, 0-删除成功
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeHealthScoreTimeSeries返回参数结构体
 */
export interface DescribeHealthScoreTimeSeriesResponse {
  /**
   * 健康得分趋势数据
   */
  Data?: HealthScoreTimeSeriesData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSecurityAuditLogExportTask返回参数结构体
 */
export interface CreateSecurityAuditLogExportTaskResponse {
  /**
   * 日志导出任务Id。
   */
  AsyncRequestId: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSecurityAuditLogExportTasks返回参数结构体
 */
export interface DeleteSecurityAuditLogExportTasksResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Mongodb索引项
 */
export interface MongoDBIndex {
  /**
   * 实例id。
   */
  ClusterId?: string
  /**
   * 表名。
   */
  Collection?: string
  /**
   * 库名。
   */
  Db?: string
  /**
   * 优化级别，1-4，优先级从高到低。
   */
  Level?: number
  /**
   * 得分。
   */
  Score?: number
  /**
   * 推荐索引列表。
   */
  IndexesToBuild?: Array<IndexesToBuild>
  /**
   * 无效索引列表。
   */
  IndexesToDrop?: Array<IndexesToDrop>
}

/**
 * CreateDBDiagReportUrl请求参数结构体
 */
export interface CreateDBDiagReportUrlRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
示例值：cdb-dctw4edd
   */
  InstanceId: string
  /**
   * 健康报告相应的任务ID，可通过[DescribeDBDiagReportTasks](https://cloud.tencent.com/document/product/1130/54873)查询。
   */
  AsyncRequestId: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * redis自治事件任务详情
 */
export interface AutonomyActionVo {
  /**
   * 自治任务ID。
   */
  ActionId?: number
  /**
   * 自治事件ID。
   */
  EventId?: number
  /**
   * 类型：支持RedisAutoScaleUp
   */
  Type?: string
  /**
   * 自治任务触发时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  TriggerTime?: string
  /**
   * 自治任务创建时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  CreateTime?: string
  /**
   * 自治任务更新时间，格式: "yyyy-MM-dd HH:mm:ss"
   */
  UpdateTime?: string
  /**
   * 自治任务完成时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  FinishTime?: string
  /**
   * 剩余时间，单位：秒。
   */
  ExpireTime?: number
  /**
   * 触发原因。
   */
  Reason?: string
  /**
   * 自治任务状态：RUNNING，FINISHED，TERMINATED，CANCELLED
其中：
RUNNING    - 运行中  
FINISHED   - 已完成  
TERMINATED - 已终止  
CANCELLED  - 已取消  

   */
  Status?: string
}

/**
 * DescribeSecurityAuditLogExportTasks返回参数结构体
 */
export interface DescribeSecurityAuditLogExportTasksResponse {
  /**
   * 安全审计日志导出任务列表。
   */
  Tasks: Array<SecLogExportTaskInfo>
  /**
   * 安全审计日志导出任务总数。
   */
  TotalCount: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRedisBigKeyAnalysisTasks返回参数结构体
 */
export interface DeleteRedisBigKeyAnalysisTasksResponse {
  /**
   * 状态值，为0时代表正常处理。
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisTopKeyPrefixList请求参数结构体
 */
export interface DescribeRedisTopKeyPrefixListRequest {
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 查询日期，如2021-05-27，最早可为前30天的日期。
   */
  Date: string
  /**
   * 服务产品类型，支持值包括 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 查询数目，默认为20，最大值为500。
   */
  Limit?: number
  /**
   * 分片ID数组。
   */
  ShardIds?: Array<number | bigint>
}

/**
 * 实时会话统计详情。
 */
export interface ProcessStatistic {
  /**
   * 会话详情数组。
   */
  Items: Array<SessionItem>
  /**
   * 总连接数。
   */
  AllConnSum: number
  /**
   * 总活跃连接数。
   */
  ActiveConnSum: number
}

/**
 * DescribeDBDiagHistory返回参数结构体
 */
export interface DescribeDBDiagHistoryResponse {
  /**
   * 事件描述。
   */
  Events?: Array<DiagHistoryEventItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateUserAutonomyProfile请求参数结构体
 */
export interface CreateUserAutonomyProfileRequest {
  /**
   * 配置类型，为需要配置的功能枚举值，目前包含以下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置）
   */
  ProfileType: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 自治功能相关配置，标准JSON字符串格式。
   */
  ProfileInfo?: string
}

/**
 * ModifySqlFilters请求参数结构体
 */
export interface ModifySqlFiltersRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * SQL限流任务ID列表。可通过接口[查询实例SQL限流任务列表
](https://cloud.tencent.com/document/product/1130/72831)获得。
   */
  FilterIds: Array<number | bigint>
  /**
   * 限流任务状态，仅支持传参TERMINATED - 终止。
   */
  Status: string
  /**
   * 通过 [VerifyUserAccount](https://cloud.tencent.com/document/product/1130/72828) 获取有效期为5分钟的会话token，使用后会自动延长token有效期至五分钟后。
   */
  SessionToken?: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * 监控数据
 */
export interface MonitorMetric {
  /**
   * 指标名称。
   */
  Metric?: string
  /**
   * 指标单位。
   */
  Unit?: string
  /**
   * 指标值。
   */
  Values?: Array<number>
}

/**
 * MongoDB 产品库级空间对象项，描述单个数据库的空间使用统计信息。
 */
export interface MongoDBSchemaSpaceItem {
  /**
   * <p>数据库名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Db?: string
  /**
   * <p>数据采集时间戳（毫秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * <p>磁盘占用大小（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SizeOnDisk?: number
  /**
   * <p>库级数据大小（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * <p>库级平均文档大小（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvgObjSize?: number
  /**
   * <p>库级文档数量。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * <p>库级存储大小（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * <p>库级索引总大小（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalIndexSize?: number
  /**
   * <p>库级已分配未使用空间（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFree?: number
  /**
   * <p>库级碎片率（百分比字符串）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragRatio?: string
  /**
   * <p>库级可复用文件空间（字节）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileReuseBytes?: number
  /**
   * <p>库空间占比（百分比字符串）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseRatio?: string
}

/**
 * 接收用户
 */
export interface ReceiveUin {
  /**
   * 用户名
   */
  UinName?: string
  /**
   * 用户id
   */
  Uin?: string
}

/**
 * SQL 涉及的表信息。包含库名与表名，用于在前端展示 SQL 涉及的表清单。
 */
export interface SqlExplainTableRefV2 {
  /**
   * <p>表名。</p>
   */
  TableName?: string
  /**
   * <p>表所在的数据库名。</p>
   */
  TableSchema?: string
}

/**
 * sql会话统计信息
 */
export interface StatisticInfo {
  /**
   * 统计分析的维度。
   */
  Dimension?: string
  /**
   * 统计分析的维度下的统计数据详情。
   */
  Data?: Array<StatisticDataInfo>
}

/**
 * CreateProxySessionKillTask返回参数结构体
 */
export interface CreateProxySessionKillTaskResponse {
  /**
   * 创建 kill 会话任务返回的异步任务 id
   */
  AsyncRequestId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAlarmTemplate返回参数结构体
 */
export interface DescribeAlarmTemplateResponse {
  /**
   * 模板列表
   */
  ProfileList?: Array<AlarmProfileList>
  /**
   * 模板总数
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeBlockingLogs返回参数结构体
 */
export interface DescribeBlockingLogsResponse {
  /**
   * <p>满足条件的阻塞明细总条数。</p>
   */
  TotalCount?: number
  /**
   * <p>阻塞明细行列表（按OrderBy / OrderDirection排序）。</p>
   */
  Items?: Array<BlockingLogItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBAuditLogTopSqls返回参数结构体
 */
export interface DescribeDBAuditLogTopSqlsResponse {
  /**
   * <p>符合条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>top sql 列表</p>
   */
  TopSqls?: Array<TopSqlTpl>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMetricTopProxies请求参数结构体
 */
export interface DescribeMetricTopProxiesRequest {
  /**
   * 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。
   */
  StartTime: string
  /**
   * 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。
   */
  EndTime: string
  /**
   * 实例ID列表。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mariadb"-数据库mariadb    默认为"mysql"。
   */
  Product: string
  /**
   * 指标 eg: cpu_util, connections
   */
  Metric: string
  /**
   * 默认前20条
   */
  Limit?: number
}

/**
 * CancelRedisBigKeyAnalysisTasks请求参数结构体
 */
export interface CancelRedisBigKeyAnalysisTasksRequest {
  /**
   * 自治任务ID。
   */
  AsyncRequestIds: Array<number | bigint>
  /**
   * 实列ID。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * OpenAuditService返回参数结构体
 */
export interface OpenAuditServiceResponse {
  /**
   * taskId 为0表示开通审计成功，否则开通失败
   */
  TaskId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProxyProcessStatistics请求参数结构体
 */
export interface DescribeProxyProcessStatisticsRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 该实例下需要查询的某一个 ProxyID 。
   */
  InstanceProxyId: string
  /**
   * 返回数量。
   */
  Limit: number
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 偏移量，默认0。
   */
  Offset?: number
  /**
   * 按照某字段排序。支持值包括："AllConn"，"ActiveConn"，"Ip"。
其中：

- AllConn ：表示总连接数（活跃连接 + 非活跃连接）
- ActiveConn：表示活跃连接数
- Ip：表示 IP 地址
   */
  SortBy?: string
  /**
   * 排序方向。支持值包括："DESC"，"ASC"。
其中：

- DESC：降序
- ASC：升序
   */
  OrderDirection?: string
}

/**
 * DescribeNoPrimaryKeyTables请求参数结构体
 */
export interface DescribeNoPrimaryKeyTablesRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 查询日期，如2021-05-27，最早为30天前的日期。
   */
  Date: string
  /**
   * 查询数目，默认为20，最大为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeRedisUnExpiredKeyStatistics请求参数结构体
 */
export interface DescribeRedisUnExpiredKeyStatisticsRequest {
  /**
   * 实例 ID。可通过接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 查询某个日期最新的任务，如2021-05-27，最早可为前30天的日期。该参数与AsyncRequestId参数不可同时为空。
   */
  Date?: string
  /**
   * 异步任务ID。当为空时，选择最近任务的ID。
   */
  AsyncRequestId?: number
  /**
   * 分片节点序号列表。当列表为空时，选择所有分片节点。
   */
  ShardIds?: Array<number | bigint>
}

/**
 * UpdateMonitorSwitch返回参数结构体
 */
export interface UpdateMonitorSwitchResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDiagDBInstanceConf返回参数结构体
 */
export interface ModifyDiagDBInstanceConfResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTopSpaceTablesV2返回参数结构体
 */
export interface DescribeTopSpaceTablesV2Response {
  /**
   * <p>MySQL/PG/TDSQL 系列产品表级空间对象列表。当产品为 mysql/cynosdb/tdsql/dcdb/mariadb/postgres 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MysqlObjects?: Array<MysqlSpaceObjectItem>
  /**
   * <p>PostgreSQL 产品表级空间对象列表。当产品为 postgres 时返回。字段语义与 MySQL 不同：使用 RelationSize / TableSize / IndexSize / TotalRelationSize / TableBloat 等 PG 特有指标。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgresObjects?: Array<PostgresSpaceObjectItem>
  /**
   * <p>MongoDB 产品表级（集合级）空间对象列表。当产品为 mongodb 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongodbObjects?: Array<MongoDBTableSpaceItem>
  /**
   * <p>SQL Server 产品表级空间对象列表。当产品为 sqlserver 时返回。字段结构与 MysqlSpaceObjectItem 同构（TableName 为库内限定名 schema.table）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlServerObjects?: Array<SqlServerSpaceObjectItem>
  /**
   * <p>数据采集时间戳（秒）。</p>
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 节点维度的会话统计项（仅 TDStore 产品返回）。
 */
export interface NodeStatItem {
  /**
   * <p>节点ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeId?: string
  /**
   * <p>总数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * <p>活跃数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Running?: number
}

/**
 * DescribeBlockingLockTree请求参数结构体
 */
export interface DescribeBlockingLockTreeRequest {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，固定为sqlserver。</p>
   */
  Product: string
  /**
   * <p>lock monitor 扫描轮次 ID（可从 DescribeBlockingTimeRange 返回的 MonitorLoops 列表选择，也可从 DescribeBlockingLogs / DescribeBlockingTrees 返回的 MonitorLoop 字段获取）。与 BlockingTime 二选一，MonitorLoop 优先。</p>
   */
  MonitorLoop?: string
  /**
   * <p>阻塞时间点，格式：yyyy-MM-dd HH:mm:ss。当 MonitorLoop 为空时使用该字段定位：后端会在该时间点±1分钟范围内寻找最接近的 MonitorLoop 并下钻其阻塞树。与 MonitorLoop 二选一。BlockingTime 必须在最近 30 天内，否则返回 InvalidParameterValue。</p>
   */
  BlockingTime?: string
}

/**
 * 慢日志详细信息
 */
export interface SlowLogInfoItem {
  /**
   * <p>慢日志记录时间，当product=mysql时，如果数据库版本&lt;=8.0.14 记录的是慢sql完成时间，否则记录的是开始执行时间，格式: &quot;yyyy-MM-dd HH:mm:ss&quot;</p>
   */
  Timestamp?: string
  /**
   * <p>sql语句</p>
   */
  SqlText?: string
  /**
   * <p>数据库</p>
   */
  Database?: string
  /**
   * <p>User来源</p>
   */
  UserName?: string
  /**
   * <p>IP来源</p>
   */
  UserHost?: string
  /**
   * <p>执行时间,单位秒</p>
   */
  QueryTime?: number
  /**
   * <p>锁时间,单位秒</p>
   */
  LockTime?: number
  /**
   * <p>扫描行数</p>
   */
  RowsExamined?: number
  /**
   * <p>返回行数</p>
   */
  RowsSent?: number
  /**
   *
   */
  InstanceId?: string
  /**
   *
   */
  ClientAppName?: string
  /**
   *
   */
  ClientHostName?: string
}

/**
 * DescribeRedisTopKeyPrefixList返回参数结构体
 */
export interface DescribeRedisTopKeyPrefixListResponse {
  /**
   * top key前缀列表。
   */
  Items?: Array<RedisPreKeySpaceData>
  /**
   * 采集时间戳（秒）。
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Redis  DescribeMetricTopProxies 接口返回数据
 */
export interface RedisMetricTopProxiesData {
  /**
   * host
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * Proxy Id
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceProxyId?: string
  /**
   * 端口
注意：此字段可能返回 null，表示取不到有效值。
   */
  Port?: number
  /**
   * 最新的值
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
  /**
   * 时间（秒）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: Array<number | bigint>
  /**
   * 序列数据
注意：此字段可能返回 null，表示取不到有效值。
   */
  Series?: Array<MonitorFloatMetric>
}

/**
 * DescribeHealthScore返回参数结构体
 */
export interface DescribeHealthScoreResponse {
  /**
   * <p>健康得分以及异常扣分项。</p>
   */
  Data?: HealthScoreInfo
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMongoDBProcessList返回参数结构体
 */
export interface DescribeMongoDBProcessListResponse {
  /**
   * <p>数据</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessList?: MongoDBProcessList
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeInterfaceEncryptKeyV2返回参数结构体
 */
export interface DescribeInterfaceEncryptKeyV2Response {
  /**
   * <p>RSA 公钥，Base64 编码格式，用于前端加密敏感数据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicKey?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBDiagReportContent返回参数结构体
 */
export interface DescribeDBDiagReportContentResponse {
  /**
   * 报告内容。
   */
  Report?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSlowLogTopSqls返回参数结构体
 */
export interface DescribeSlowLogTopSqlsResponse {
  /**
   * <p>符合条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>慢日志 top sql 列表</p>
   */
  Rows?: Array<SlowLogTopSqlItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBPerfTimeSeries请求参数结构体
 */
export interface DescribeDBPerfTimeSeriesRequest {
  /**
   * 需要获取性能趋势的实例ID。
   */
  InstanceId: string
  /**
   * 开始时间。
   */
  StartTime: string
  /**
   * 结束时间。
   */
  EndTime: string
  /**
   * 指标名称，多个指标之间用逗号分隔。
   */
  Metric: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB
   */
  Product: string
  /**
   * 需要获取性能趋势的集群ID。
   */
  ClusterId?: string
  /**
   * 性能数据统计粒度。
   */
  Period?: number
  /**
   * 实列节点ID。
   */
  InstanceNodeId?: string
  /**
   * 实列代理ID。
   */
  InstanceProxyId?: string
  /**
   * 代理节点ID。
   */
  ProxyId?: string
}

/**
 * CreateTableSpaceDataRefreshTaskV2请求参数结构体
 */
export interface CreateTableSpaceDataRefreshTaskV2Request {
  /**
   * <p>服务产品类型，mysql, cynosdb, dcdb, mariadb, postgres, mongodb, tdstore, sqlserver</p>
   */
  Product: string
  /**
   * <p>数据库名（SchemaName）。与 TableName 同时传入时执行单库刷新（仅刷新指定表）。</p>
   */
  TableSchema?: string
  /**
   * <p>表名（TableName）。与 TableSchema 同时传入时执行单库刷新；支持逗号分隔多个表名，</p>
   */
  TableName?: string
  /**
   * <p>集群 ID（dcdb 产品场景使用，与 InstanceId 二选一）。</p>
   */
  ClusterId?: string
  /**
   * <p>InstanceId（字段详细说明待补充）</p>
   */
  InstanceId?: string
}

/**
 * DescribeProxySessionKillTasks返回参数结构体
 */
export interface DescribeProxySessionKillTasksResponse {
  /**
   * kill 任务的详情。
   */
  Tasks?: Array<TaskInfo>
  /**
   * 任务总数。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 慢日志来源用户详情。
 */
export interface SlowLogUser {
  /**
   * 来源用户名。
   */
  UserName?: string
  /**
   * 该来源用户名的慢日志数目占总数目的比例，单位%。
   */
  Ratio?: number
  /**
   * 该来源用户名的慢日志数目。
   */
  Count?: number
}

/**
 * CloseAuditService请求参数结构体
 */
export interface CloseAuditServiceRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。
   */
  Product: string
  /**
   * NodeRequestType主要标识数据库产品类型，与Product保持一致。如："dcdb" ,"mariadb"。
   */
  NodeRequestType: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
}

/**
 * 健康报告URL信息
 */
export interface DiagReportUrlItem {
  /**
   * 异步任务ID。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncRequestId?: number
  /**
   * 报告下载地址。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReportUrl?: string
  /**
   * 链接过期时间，Unix时间戳（秒），-1表示永不过期。
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExpireTime?: number
}

/**
 * 会话统计基础项，按 User/Host/DB 维度使用。
 */
export interface StatItem {
  /**
   * <p>用户名（按用户维度统计时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * <p>主机地址（按主机维度统计时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * <p>数据库名（按数据库维度统计时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DB?: string
  /**
   * <p>总数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * <p>活跃数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Running?: number
  /**
   * <p>总执行时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSum?: number
  /**
   * <p>平均执行时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeAvg?: number
}

/**
 * 库表空间时序数据
 */
export interface TableSpaceTimeSeries {
  /**
   * 表名。
   */
  TableName?: string
  /**
   * 库名。
   */
  TableSchema?: string
  /**
   * 库表的存储引擎。
   */
  Engine?: string
  /**
   * 单位时间间隔内的空间指标数据。
   */
  SeriesData?: MonitorFloatMetricSeriesData
}

/**
 * DescribeTopSpaceTables请求参数结构体
 */
export interface DescribeTopSpaceTablesRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 返回的Top表数量，最大值为100，默认为20。
   */
  Limit?: number
  /**
   * 筛选Top表所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。
其中：
DataLength       - 数据长度  
IndexLength      - 索引长度  
TotalLength      - 总长度  
DataFree         - 空闲空间  
FragRatio        - 碎片率  
TableRows        - 表行数  
PhysicalFileSize - 物理文件大小
   */
  SortBy?: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * CreateRedisBigKeyAnalysisTask返回参数结构体
 */
export interface CreateRedisBigKeyAnalysisTaskResponse {
  /**
   * <p>异步任务ID。</p>
   */
  AsyncRequestId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisCommandCostStatistics返回参数结构体
 */
export interface DescribeRedisCommandCostStatisticsResponse {
  /**
   * redis延迟分布区间
   */
  CmdCostGroups?: Array<CmdCostGroup>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 死锁事件列表。按事件时间倒序排列（最近的死锁在前）。
 */
export interface DeadLockLogItem {
  /**
   * <p>实例 ID，例如 mssql-ks3s56dj。</p>
   */
  InstanceId?: string
  /**
   * <p>时间字段来源。XML_EVENT 表示时间来自 xml_deadlock_report 的引擎打点；OBSERVED_LOG 表示时间来自 chain/lock 观测记录（partial 事件）。</p>
   */
  TimestampSource?: string
  /**
   * <p>降级原因码。IsPartial=true 时值为 XML_NOT_AVAILABLE；否则为空。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartialReasonCode?: string
  /**
   * <p>被回滚的进程内部指针列表，例如 process260256c7468。与 Resources.Owners/Waiters.ProcessId 对齐，可用于死锁环节点定位。</p>
   */
  VictimProcessIds?: Array<string>
  /**
   * <p>原始负载是否被上游截断。true 表示 XmlReport 或 chain/lock payload 有过截断，会影响诊断可信度。</p>
   */
  PayloadTruncated?: boolean
  /**
   * <p>组成本事件的所有 XEvent 原始消息 UUID 列表（去重后按字典序排序），用于多源溯源、审计、补数。</p>
   */
  SourceUuids?: Array<string>
  /**
   * <p>实际可归因（有 TransactionId）的事务数量。</p>
   */
  ObservedTransactionCount?: number
  /**
   * <p>死锁发生时间。ISO-8601 带偏移格式，例如 2026-09-16T06:58:52.611+00:00。来源于 XEvent 原始 timestamp。</p>
   */
  EventTimestamp?: string
  /**
   * <p>死锁图完整性。COMPLETE 表示成功装配 xml_deadlock_report；MISSING 表示无 xml 只有 chain/lock 消息（对应 IsPartial=true）。</p>
   */
  GraphStatus?: string
  /**
   * <p>本次响应中是否内联了原始死锁 XML。仅当请求参数 IncludeXml=true 且事件为 COMPLETE 时为 true。</p>
   */
  XmlIncluded?: boolean
  /**
   * <p>参与死锁的进程总数。2 方死锁最常见，N 方死锁更严重。</p>
   */
  ProcessCount?: number
  /**
   * <p>参与死锁的事务列表（按 IsVictim=true 排前、TransactionId 升序）。每个事务下可能有多个 Session（例如并行执行 worker）。</p>
   */
  Transactions?: Array<DeadlockTransaction>
  /**
   * <p>引擎内的死锁编号，例如 84。与 SQL Server 端 xml_deadlock_report 对齐。同实例短期内可辨识，重启后会复用。若上游数据缺失则为 null。</p>
   */
  DeadlockId?: string
  /**
   * <p>原始 SQL Server 死锁图 XML 字符串（xml_deadlock_report 输出）。IncludeXml=false 或事件为 partial 时为 null。可用于前端直接绘制死锁环、AI 深度诊断，或落到对象存储做冷归档。</p>
   */
  XmlReport?: string
  /**
   * <p>原始 XML 字节数，用于采集侧健康度评估。partial 事件为 null。</p>
   */
  OriginalXmlBytes?: number
  /**
   * <p>被 SQL Server 选中回滚的会话 SPID 列表（去重）。DBA 复盘定位牺牲者的核心字段。</p>
   */
  VictimSessionIds?: Array<number | bigint>
  /**
   * <p>是否为降级 partial 事件。true 表示无 xml_deadlock_report，Transactions/Resources 只能从 chain/lock 消息尽力还原。AI 诊断前建议过滤 IsPartial=true 的记录。</p>
   */
  IsPartial?: boolean
  /**
   * <p>涉及的数据库名去重列表，用于分库聚合与影响范围判断。</p>
   */
  DatabaseNames?: Array<string>
  /**
   * <p>事件唯一 ID，格式为 xml:&lt;uuid&gt; 或 partial:&lt;uuid&gt;。前缀 xml 表示由 xml_deadlock_report 装配的完整事件；partial 表示只有 chain/lock 消息的降级事件。可作为幂等主键。</p>
   */
  EventId?: string
  /**
   * <p>死锁事件级签名（SHA-1 前 16 位）。基于参与死锁的所有锁资源三元组 (Kind, ObjectName, IndexName, Mode) 排序后计算，用于聚合相同锁冲突模式的死锁模板。partial 事件无 Resources 时为 null。</p>
   */
  DeadlockSignature?: string
  /**
   * <p>死锁涉及的锁资源节点列表。每个资源节点有若干 Owners（持有边）与 Waiters（等待边），二者组合构成死锁环。partial 事件为空数组。</p>
   */
  Resources?: Array<DeadlockResource>
  /**
   * <p>XE 辅助事件（chain/lock）与 XML 图的关联状态。MATCHED 表示至少一个 chain/lock 消息已关联到该 xml；UNMATCHED 表示只有孤立 xml 或降级 partial 事件。</p>
   */
  AssociationStatus?: string
  /**
   * <p>参与死锁的事务总数（有 TransactionId 的会话按事务分组后的数量）。当存在无 TransactionId 的会话时为 null，通过 ObservedTransactionCount 与该字段的差值可以判断归因缺失情况。</p>
   */
  TransactionCount?: number
}

/**
 * DescribeDBAutonomyActions返回参数结构体
 */
export interface DescribeDBAutonomyActionsResponse {
  /**
   * 自治事件总数。
   */
  TotalCount?: number
  /**
   * 自治事件列表。
   */
  Actions?: Array<AutonomyActionVo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisBigKeyAnalysisTasks返回参数结构体
 */
export interface DescribeRedisBigKeyAnalysisTasksResponse {
  /**
   * 任务总数。
   */
  TotalCount?: number
  /**
   * 任务列表。
   */
  Tasks?: Array<RedisBigKeyTask>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBDiagReportTasks返回参数结构体
 */
export interface DescribeDBDiagReportTasksResponse {
  /**
   * <p>任务总数目。</p>
   */
  TotalCount?: number
  /**
   * <p>任务列表。</p>
   */
  Tasks?: Array<HealthReportTask>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例详情
 */
export interface AuditInstanceInfo {
  /**
   * appId。
   */
  AppId?: number
  /**
   * 审计状态，0-未开通审计；1-已开通审计。
   */
  AuditStatus?: number
  /**
   * 实例Id。
   */
  InstanceId?: string
  /**
   * 实例名称。
   */
  InstanceName?: string
  /**
   * 项目Id。
   */
  ProjectId?: number
  /**
   * 实例所在地域。
   */
  Region?: string
  /**
   * 资源Tags。
   */
  ResourceTags?: Array<string>
}

/**
 * DescribeRedisProcessList返回参数结构体
 */
export interface DescribeRedisProcessListResponse {
  /**
   * 该实例的Proxy节点数量，可用于分页查询。
   */
  ProxyCount?: number
  /**
   * 实时会话详情列表。
   */
  Processes?: Array<Process>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 慢日志TopSql
 */
export interface SlowLogTopSqlItem {
  /**
   * sql总锁等待时间，单位秒
   */
  LockTime?: number
  /**
   * 最大锁等待时间，单位秒
   */
  LockTimeMax?: number
  /**
   * 最小锁等待时间，单位秒
   */
  LockTimeMin?: number
  /**
   * 总扫描行数
   */
  RowsExamined?: number
  /**
   * 最大扫描行数
   */
  RowsExaminedMax?: number
  /**
   * 最小扫描行数
   */
  RowsExaminedMin?: number
  /**
   * 总耗时，单位秒
   */
  QueryTime?: number
  /**
   * 最大执行时间，单位秒
   */
  QueryTimeMax?: number
  /**
   * 最小执行时间，单位秒
   */
  QueryTimeMin?: number
  /**
   * 总返回行数
   */
  RowsSent?: number
  /**
   * 最大返回行数
   */
  RowsSentMax?: number
  /**
   * 最小返回行数
   */
  RowsSentMin?: number
  /**
   * 执行次数
   */
  ExecTimes?: number
  /**
   * sql模板
   */
  SqlTemplate?: string
  /**
   * 带参数SQL（随机）
   */
  SqlText?: string
  /**
   * 数据库名
   */
  Schema?: string
  /**
   * 总耗时占比，单位%
   */
  QueryTimeRatio?: number
  /**
   * sql总锁等待时间占比，单位%
   */
  LockTimeRatio?: number
  /**
   * 总扫描行数占比，单位%
   */
  RowsExaminedRatio?: number
  /**
   * 总返回行数占比，单位%
   */
  RowsSentRatio?: number
  /**
   * 平均执行时间，单位秒
   */
  QueryTimeAvg?: number
  /**
   * 平均返回行数
   */
  RowsSentAvg?: number
  /**
   * 平均锁等待时间，单位秒
   */
  LockTimeAvg?: number
  /**
   * 平均扫描行数
   */
  RowsExaminedAvg?: number
  /**
   * SQL模板的MD5值
   */
  Md5?: string
  /**
   *
   */
  SqlType?: string
  /**
   *
   */
  InstanceId?: string
}

/**
 * DescribeRedisSlowLogTopSqls返回参数结构体
 */
export interface DescribeRedisSlowLogTopSqlsResponse {
  /**
   * 符合条件的记录总数。
   */
  TotalCount?: number
  /**
   * 慢日志 top sql 列表。
   */
  Rows?: Array<SlowLogAgg>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMySqlProcessList返回参数结构体
 */
export interface DescribeMySqlProcessListResponse {
  /**
   * <p>实时线程列表。</p>
   */
  ProcessList?: Array<MySqlProcess>
  /**
   * <p>sql会话统计信息。如果请求参数中包含StatDimensions，该参数则可能返回，否则不返回。</p>
   */
  Statistics?: Array<StatisticInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAllUserContact返回参数结构体
 */
export interface DescribeAllUserContactResponse {
  /**
   * 联系人的总数量。
   */
  TotalCount?: number
  /**
   * 联系人的信息。
   */
  Contacts?: Array<ContactItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAlarmPolicy请求参数结构体
 */
export interface ModifyAlarmPolicyRequest {
  /**
   * 策略类型，固定值：instance， instance-代表实例类型策略
   */
  ApplyType: string
  /**
   * 策略是否开启，0-代表开启，1-代表关闭
   */
  Enable: number
  /**
   * 实例id列表，可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceIds: Array<InstanceID>
  /**
   * User-动态关联该用户所有实例
Instance-关联实例列表的实例
   */
  NewProfileLevel: string
  /**
   * 新策略名，包含中文英文数字，长度在60个字符以内，不能以“_”开头。
   */
  NewProfileName: string
  /**
   * 旧策略名，包含中文英文数字，长度在60个字符以内，不能以“_”开头。
   */
  ProfileName: string
  /**
   * 策略类型，固定值：alarm_policy
   */
  ProfileType: string
  /**
   * 备注
   */
  Remark: string
  /**
   * 规则类型 0-快速，1-自定义 若值为0，则QuickRule不能为空，若值为1，则Rules 不能为空
   */
  RuleType: number
  /**
   * 接受模板
   */
  TemplateInfo: Array<TemplateInfo>
  /**
   * 快速规则  支持包括fatal-致命, critical-严重,
warning-告警,
information-通知，与Rules互斥
   */
  QuickRule?: string
  /**
   * 自定义规则，与QuickRule互斥。
   */
  Rules?: Array<AlarmsRules>
}

/**
 * DescribeTableSpaceDataV2返回参数结构体
 */
export interface DescribeTableSpaceDataV2Response {
  /**
   * <p>MySQL 系列产品表空间数据。当产品为 mysql/cynosdb/tdsql/dcdb/mariadb 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MysqlTableSpaceData?: MysqlSpaceObjectItem
  /**
   * <p>PostgreSQL 产品表空间数据。当产品为 postgres 时返回。字段语义与 MySQL 不同：使用 RelationSize / TableSize / IndexSize / TotalRelationSize / TableBloat 等 PG 特有指标。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgresTableSpaceData?: PostgresSpaceObjectItem
  /**
   * <p>MongoDB 产品表空间数据。当产品为 mongodb 时返回。包含集合级明细数组 SpaceSchemas 以及外层采集时间戳 Timestamp（秒级）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongodbTableSpaceData?: MongodbSpaceObjectItem
  /**
   * <p>SQL Server 产品表空间数据。当产品为 sqlserver 时返回。字段结构与 MysqlSpaceObjectItem 同构，无 FragRatio / PhysicalFileSize。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlServerTableSpaceData?: SqlServerSpaceObjectItem
  /**
   * <p>数据采集时间戳（秒）。可能为空（部分产品分支/异常场景下不保证返回），调用方请做空值兼容。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifySqlFilters返回参数结构体
 */
export interface ModifySqlFiltersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * KillMySqlThreads返回参数结构体
 */
export interface KillMySqlThreadsResponse {
  /**
   * kill完成的sql会话ID列表。
   */
  Threads?: Array<number | bigint>
  /**
   * 执行ID， Prepare阶段的任务输出，用于Commit阶段中指定执行kill操作的会话ID。
   */
  SqlExecId?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBAutonomyEvents返回参数结构体
 */
export interface DescribeDBAutonomyEventsResponse {
  /**
   * 自治事件列表总数。
   */
  TotalCount?: number
  /**
   * 自治事件列表。
   */
  Events?: Array<AutonomyEventVo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAuditLogFile返回参数结构体
 */
export interface DeleteAuditLogFileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeHealthScore请求参数结构体
 */
export interface DescribeHealthScoreRequest {
  /**
   * <p>需要获取健康得分的实例ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。如果是dcdb(TDSQL MySQL)，请使用 <code>{ClusterId}&amp;{InstanceId}</code> 拼接结果代替入参</p>
   */
  InstanceId: string
  /**
   * <p>获取健康得分的时间，时间格式如：2019-09-10 12:13:14。</p>
   */
  Time: string
  /**
   * <p>服务产品类型，支持值包括：&quot;mysql&quot; - 云数据库 MySQL，&quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL，&quot;dcdb&quot; - 云数据库 TDSQL MySQL，&quot;mariadb&quot; - 云数据库 MariaDB，&quot;tdstore&quot; - 云数据库 TDSQL TDStore 版，&quot;mongodb&quot; - 云数据库 MongoDB，&quot;sqlserver&quot; - 云数据库 SQL Server，&quot;postgres&quot; - 云数据库 PostgreSQL，&quot;redis&quot; - 云数据库 Redis，默认为&quot;mysql&quot;。</p>
   */
  Product: string
}

/**
 * DescribeRedisTopHotKeys返回参数结构体
 */
export interface DescribeRedisTopHotKeysResponse {
  /**
   * 热Key分析结果
   */
  TopHotKeys?: Array<TopHotKeys>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSlowLogs返回参数结构体
 */
export interface DescribeSlowLogsResponse {
  /**
   * <p>符合条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>慢日志明细</p>
   */
  Rows?: Array<SlowLogInfoItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EXPLAIN TRADITIONAL 格式的执行计划行（共 12 列），字段语义与 MySQL 原生 EXPLAIN 输出一致。
 */
export type SqlExplainRowV2 = null

/**
 * DescribeSlowLogTimeSeriesStats请求参数结构体
 */
export interface DescribeSlowLogTimeSeriesStatsRequest {
  /**
   * 实例 ID 。
   */
  InstanceId: string
  /**
   * 开始时间，如“2019-09-10 12:13:14”。
   */
  StartTime: string
  /**
   * 结束时间，如“2019-09-10 12:13:14”，结束时间与开始时间的间隔最大可为7天。
   */
  EndTime: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，默认为"mysql"。
   */
  Product?: string
  /**
   * Proxy节点ID。
   */
  InstanceProxyId?: string
  /**
   * 实列节点ID。
   */
  InstanceNodeId?: string
  /**
   * 查询类型，目前支持值：mongod，mongos。
   */
  Type?: string
}

/**
 * DescribeDBPerfTimeSeries返回参数结构体
 */
export interface DescribeDBPerfTimeSeriesResponse {
  /**
   * 实列性能数据。
   */
  Data?: MonitorMetricSeriesData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuditLogFile返回参数结构体
 */
export interface CreateAuditLogFileResponse {
  /**
   * 审计日志文件下载的任务ID
   */
  AsyncRequestId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteSqlFilters返回参数结构体
 */
export interface DeleteSqlFiltersResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeHealthScoreTimeSeries请求参数结构体
 */
export interface DescribeHealthScoreTimeSeriesRequest {
  /**
   * 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。
   */
  StartTime: string
  /**
   * 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。
   */
  EndTime: string
  /**
   * 实例ID列表。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mariadb"-数据库mariadb    默认为"mysql"。
   */
  Product: string
}

/**
 * DescribeDBDiagEvents请求参数结构体
 */
export interface DescribeDBDiagEventsRequest {
  /**
   * <p>开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。</p>
   */
  StartTime: string
  /**
   * <p>结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。</p>
   */
  EndTime: string
  /**
   * <p>风险等级列表，取值按影响程度从高至低分别为：1 - 致命、2 -严重、3 - 告警、4 - 提示、5 -健康。</p>
   */
  Severities?: Array<number | bigint>
  /**
   * <p>诊断项列表，对于MySQL支持Connectivity,IUDSlow,SlowSql,SlowQueries,WaitRowLock,TrxNotCommit,DDLWaitMDL,IUDWaitMDL,QueryWaitMDL,DeadLock,ReadLock,SqlWaitMDL,FlushWaitLock,HighActiveSession,HighRequest,ManyPrepareStatement,SpaceUsage,MemoryUsage,CpuUsage,DbHealthCheck,LowTableOpenCacheHit,RiskAccount,BigTable,ReplIOError,ReplROResources,ReplSqlError,ReplDelayByDDL,ReplDelayByTrx,ReplDelayByRLock,AutoIncrement,AutoIncrementOverflowV2,BinlogDumpNonGtid,ReplDelay,Switch,BackendInstanceMigration,RoRemove,OutOfStorage,OutOfMemory,CpuUsagePeak,MemoryUsagePeak,SpaceUsagePeak,SqlJoinColumnTypeInconsistent,HighLatencyInTimeWindow</p>
   */
  DiagItems?: Array<string>
  /**
   * <p>实例ID列表。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。<br>查询TDSQL MySQL分布式实例:Instanceld：填写集群ID&amp;Shard实例ID，如：dcdbt-157xxxk&amp;shard-qxxxx</p>
   */
  InstanceIds?: Array<string>
  /**
   * <p>服务产品类型，支持值包括：&quot;mysql&quot; - 云数据库 MySQL，&quot;mongodb&quot;- 云数据库MongoDB, &quot;postgres&quot;-云数据库postgres,云数据库&quot;redis&quot; - 云数据库 Redis，&quot;mariadb&quot;-数据库mariadb，&quot;cynosdb&quot;-数据库 TDSQL-C, &quot;dcdb&quot;-数据库TDSQL MySQL    默认为&quot;mysql&quot;。</p>
   */
  Product?: string
  /**
   * <p>偏移量，默认0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大值为50。</p>
   */
  Limit?: number
}

/**
 * MongoDB 集合级空间使用明细，包含集合的存储、索引、碎片等各维度指标。
 */
export interface MongoCollectionDetail {
  /**
   * 集合命名空间，格式为 db.collection。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollStats?: string
  /**
   * 集合逻辑大小（字节，未压缩）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CollectionSize?: number
  /**
   * 集合已分配但未使用的空间（字节）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFree?: number
  /**
   * 空间利用率（百分比字符串）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpaceRatio?: string
  /**
   * 碎片率（百分比字符串）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragRatio?: string
  /**
   * 集合数据大小（字节）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Size?: number
  /**
   * 所有索引占用大小（字节）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalIndexSize?: number
  /**
   * 平均文档大小（字节）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AvgObjSize?: number
  /**
   * 集合实际占用存储大小（字节，压缩后）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  StorageSize?: number
  /**
   * 文档数量。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Count?: number
  /**
   * 压缩率（百分比字符串）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CompressionRatio?: string
  /**
   * 可复用文件空间（字节）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileReuseBytes?: number
}

/**
 * 慢日志来源地址详情。
 */
export interface SlowLogHost {
  /**
   * 来源地址。
   */
  UserHost: string
  /**
   * 该来源地址的慢日志数目占总数目的比例，单位%。
   */
  Ratio: number
  /**
   * 该来源地址的慢日志数目。
   */
  Count: number
}

/**
 * VerifyUserAccount请求参数结构体
 */
export interface VerifyUserAccountRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 数据库账号名。
   */
  User: string
  /**
   * 数据库账号密码。
   */
  Password: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * 库表空间统计数据。
 */
export interface TableSpaceData {
  /**
   * 表名。
   */
  TableName?: string
  /**
   * 库名。
   */
  TableSchema?: string
  /**
   * 库表的存储引擎。
   */
  Engine?: string
  /**
   * 数据空间（MB）。
   */
  DataLength?: number
  /**
   * 索引空间（MB）。
   */
  IndexLength?: number
  /**
   * 碎片空间（MB）。
   */
  DataFree?: number
  /**
   * 总使用空间（MB）。
   */
  TotalLength?: number
  /**
   * 碎片率（%）。
   */
  FragRatio?: number
  /**
   * 行数。
   */
  TableRows?: number
  /**
   * 表对应的独立物理文件大小（MB）。
   */
  PhysicalFileSize?: number
}

/**
 * 异常事件信息。
 */
export interface EventInfo {
  /**
   * 事件 ID 。
   */
  EventId?: number
  /**
   * 诊断类型。包含以下值：内存利用率，CPU利用率，磁盘空间利用率，复制，复制IO线程中断。
   */
  DiagType?: string
  /**
   * 开始时间。格式: "yyyy-MM-dd'T'HH:mm:ssXXX"
   */
  StartTime?: string
  /**
   * 结束时间。格式: "yyyy-MM-dd'T'HH:mm:ssXXX"
   */
  EndTime?: string
  /**
   * 概要。
   */
  Outline?: string
  /**
   * 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。
   */
  Severity?: number
  /**
   * 扣分。
   */
  ScoreLost?: number
  /**
   * 保留字段。
   */
  Metric?: string
  /**
   * 告警数目。
   */
  Count?: number
}

/**
 * KillMySqlThreads请求参数结构体
 */
export interface KillMySqlThreadsRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * kill会话任务的阶段，取值包括："Prepare"-准备阶段，"Commit"-提交阶段。
   */
  Stage: string
  /**
   * 需要kill的sql会话ID列表，通过接口[查询实时线程列表](https://cloud.tencent.com/document/product/1130/57824)
此参数用于Prepare阶段。
   */
  Threads?: Array<number | bigint>
  /**
   * 执行ID，此参数用于Commit阶段。
   */
  SqlExecId?: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
  /**
   * 默认是true，会记录下kill的记录；该参数为true, 则在kill操作前校验目标会话是否存在，存在则继续kill，否则取消kill。为了加快kill速度，可设置为false。
   */
  RecordHistory?: boolean
}

/**
 * 数据库实例基本信息
 */
export interface InstanceItem {
  /**
   * <p>实例ID。</p>
   */
  InstanceId?: string
  /**
   * <p>数据库类型，如 mysql、cynosdb、mariadb、dcdb、mongodb、postgres、redis、dbbrain-mysql、tdstore。</p>
   */
  Product?: string
  /**
   * <p>地域英文ID。</p>
   */
  Region?: string
  /**
   * <p>集群ID，仅集群类产品返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>引擎版本。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EngineVersion?: string
  /**
   * <p>实例状态，1表示运行中。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
  /**
   * <p>实例创建时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>实例到期时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DeadlineTime?: string
}

/**
 * PostgreSQL 单个会话详情，列名全大写（对齐 v1 handler upperNames）。
 */
export interface PostgresProcessItem {
  /**
   * <p>进程ID（后端进程 pid）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PID?: string
  /**
   * <p>客户端 IP。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * <p>客户端端口。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClientPort?: string
  /**
   * <p>数据库名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DB?: string
  /**
   * <p>用户名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * <p>SQL 语句。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Info?: string
  /**
   * <p>应用名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppName?: string
  /**
   * <p>语句开始时间。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StatementStart?: string
  /**
   * <p>会话状态。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * <p>SQL ID（模板 ID）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlId?: string
  /**
   * <p>运行时间，单位秒。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSec?: string
}

/**
 * 阻塞日志扁平明细行：一次blocked_process_report（blocker→blocked边）在某一次monitorLoop内被lock monitor捕获的瞬时数据。
 */
export interface BlockingLogItem {
  /**
   * <p>本条明细行上报时间（事件时间，__time；时区UTC+8），格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReportTime?: string
  /**
   * <p>监控轮次ID（同一实例内唯一标识一次采集快照，可透传至DescribeBlockingLockTree下钻查看完整阻塞树）。文本承载数值。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorLoop?: string
  /**
   * <p>被阻塞方的等待时长（毫秒）。来源：Kafka顶层Fields.duration÷1000（微秒→毫秒），来自SQL Server内核XEvent事件的duration字段。与BlockedWaitTimeMs来源不同但通常非常接近（非严格相等，两者为同一事件的两个独立快照）；仅为OrderBy=durationMs排序别名保留。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DurationMs?: number
  /**
   * <p>阻塞发生所在的数据库名称。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * <p>阻塞发生所在的数据库 ID（Fields.database_id，对应 SQL Server sys.databases.database_id）。可配合 DatabaseName 使用：ID 稳定、Name 易读；Name 在重命名场景下会变化，ID 则不会。采样为空时该字段不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseId?: number
  /**
   * <p>阻塞锁资源归属的对象 ID（Fields.object_id，对应 SQL Server sys.objects.object_id）。标识具体的表/视图/存储过程等用户对象；可结合 sys.objects 元数据查询对象名。采样为空时该字段不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ObjectId?: number
  /**
   * <p>阻塞锁资源归属的索引 ID（Fields.index_id，对应 SQL Server sys.indexes.index_id）。常见取值：0=堆（无聚集索引）、1=聚集索引、&gt;1=非聚集索引；&gt;250 通常为系统内部索引（如全文/XML/空间索引），诊断时按&quot;是否为用户索引&quot;判断即可。采样为空时该字段不返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexId?: number
  /**
   * <p>根因分类（与枚举BlockingRootCause一一对应）。取值：C1_LONG_QUERY=长查询正常运行阻塞；C2_SLEEPING_UNCOMMITTED=休眠会话且存在未提交事务；C3_CLIENT_NOT_FETCHING=客户端未取完结果行；C4_APP_DEADLOCK=应用层分布式死锁；C5_ROLLBACK=会话正在rollback；C6_ORPHAN_TRANSACTION=孤立事务；UNKNOWN=未识别。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RootCause?: string
  /**
   * <p>根因分类的可读中文描述（服务端已完成中文化，前端可直接展示；与RootCause代号一一对应，例如C1_LONG_QUERY→&quot;长查询正常运行阻塞，考虑优化SQL/索引&quot;，未识别或空值统一返回&quot;未识别&quot;）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RootCauseDesc?: string
  /**
   * <p>头阻塞会话 ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingSessionId?: number
  /**
   * <p>头阻塞会话数据库用户。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingLoginName?: string
  /**
   * <p>头阻塞会话客户端主机。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingHostName?: string
  /**
   * <p>头阻塞会话客户端应用名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingClientApp?: string
  /**
   * <p>头阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status文本），常见取值：running / sleeping / suspended / background。sleeping+trancount&gt;0是C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingStatus?: string
  /**
   * <p>头阻塞会话事务隔离级别（SQL Server原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingIsolationLevel?: string
  /**
   * <p>头阻塞会话当前显式事务名（XEvent transactionname，如user_transaction / implicit_transaction）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingTransactionName?: string
  /**
   * <p>头阻塞会话当前显式事务嵌套层数（XEvent trancount）。&gt;0表示持有显式事务；与BlockingStatus=sleeping组合是C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingTranCount?: number
  /**
   * <p>头阻塞会话显式事务BEGIN TRAN时刻（XEvent lasttranstarted，SQL Server服务端本地时区的ISO 8601字符串，无时区后缀）。该字段代表事务持锁开始时刻：ReportTime-BlockingLastTranStarted≈事务持锁时长，用于C1_LONG_QUERY / C6_ORPHAN_TRANSACTION根因复核；在多语句事务场景下比lastbatchstarted更稳定（不会被每个新batch刷新）。值为空表示XML未提供该属性（blocking-process侧常见）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingLastTranStarted?: string
  /**
   * <p>头阻塞会话正在执行的SQL原文（对应DBCC INPUTBUFFER返回内容，单条最长16KB，超长截断）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingInputBuffer?: string
  /**
   * <p>头阻塞SQL归一化模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingSqlTemplate?: string
  /**
   * <p>头阻塞SQL模板MD5。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingSqlMd5?: string
  /**
   * <p>头阻塞会话持有或请求的锁模式（SQL Server原生lock_mode枚举；blocker通常不处于等锁状态，该字段多为空）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingLockMode?: string
  /**
   * <p>头阻塞会话自身的等待时长（毫秒）。多数场景为0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingWaitTimeMs?: number
  /**
   * <p>被阻塞会话 ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedSessionId?: number
  /**
   * <p>被阻塞会话事务ID（SQL Server transaction_id，bigint）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedTransactionId?: number
  /**
   * <p>被阻塞会话等待时长（毫秒）。来源：XML &lt;blocked-process&gt;&lt;process waittime&gt;属性（来自ys.dm_os_waiting_tasks.wait_duration_ms在report生成瞬间的快照）。与DurationMs来源不同但通常非常接近；仅为OrderBy=blockedWaitTimeMs排序别名保留。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedWaitTimeMs?: number
  /**
   * <p>被阻塞会话正在等待的锁模式（SQL Server原生lock_mode枚举，常见取值：S、U、X、IS、IU、IX、SIU、SIX、UIX、Sch-S、Sch-M）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedLockMode?: string
  /**
   * <p>被阻塞会话等待资源。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedWaitResource?: string
  /**
   * <p>被阻塞会话数据库用户。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedLoginName?: string
  /**
   * <p>被阻塞会话客户端主机。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedHostName?: string
  /**
   * <p>被阻塞会话客户端应用名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedClientApp?: string
  /**
   * <p>被阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status文本），常见取值：running / sleeping / suspended / background。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedStatus?: string
  /**
   * <p>被阻塞会话事务隔离级别（SQL Server原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedIsolationLevel?: string
  /**
   * <p>被阻塞会话当前显式事务名（XEvent transactionname）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedTransactionName?: string
  /**
   * <p>被阻塞会话当前显式事务嵌套层数（XEvent trancount）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedTranCount?: number
  /**
   * <p>被阻塞会话显式事务BEGIN TRAN时刻（XEvent lasttranstarted，SQL Server服务端本地时区的ISO 8601字符串，无时区后缀）。该字段代表事务开始时刻，在多语句事务场景下比lastbatchstarted更稳定。咨视值1900-01-01T00:00:00表示未知。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedLastTranStarted?: string
  /**
   * <p>被阻塞会话正在执行的SQL原文（对应DBCC INPUTBUFFER返回内容，单条最长16KB，超长截断）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedInputBuffer?: string
  /**
   * <p>被阻塞SQL归一化模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedSqlTemplate?: string
  /**
   * <p>被阻塞SQL模板MD5。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedSqlMd5?: string
  /**
   * <p>被阻塞方 blocked_process_report 原始 XML 文本（含完整执行计划、等待链、死锁明细等原始现场；字段体积较大，KB 级起步）。仅当请求参数 WithXml=true 时才返回；默认 false 时该字段省略，不出现在响应体中。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockedProcessXml?: string
}

/**
 * DescribeRedisTopCostCommands请求参数结构体
 */
export interface DescribeRedisTopCostCommandsRequest {
  /**
   * 开始时间，如“2021-05-27 00:00:00”，支持的最早查询时间为当前时间的前30天。
   */
  StartTime: string
  /**
   * 结束时间，如“2021-05-27 01:00:00”，支持的最早查询时间为当前时间的前30天。
   */
  EndTime: string
  /**
   * 实例ID列表。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mariadb"-数据库mariadb    默认为"mysql"。
   */
  Product: string
  /**
   * 默认前20条
   */
  Limit?: number
}

/**
 * DescribeDBDiagEvent请求参数结构体
 */
export interface DescribeDBDiagEventRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。

查询TDSQL MySQL分布式实例:Instanceld：填写集群ID&Shard实例ID，如：dcdbt-157xxxk&shard-qxxxx
   */
  InstanceId: string
  /**
   * 事件 ID 。通过“获取实例诊断历史[DescribeDBDiagHistory](https://cloud.tencent.com/document/product/1130/39559) ”获取。
   */
  EventId: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"mariadb"-mariadb;"cynosdb"-TDSQL-C for MySQL ;"dcdb"-TDSQL MySQL ;"redis" - 云数据库 Redis，默认为"mysql"。
   */
  Product?: string
}

/**
 * CancelDBAutonomyEvent返回参数结构体
 */
export interface CancelDBAutonomyEventResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMongoDBKillTask请求参数结构体
 */
export interface CreateMongoDBKillTaskRequest {
  /**
   * kill会话任务的关联实例ID。
   */
  InstanceId: string
  /**
   * 任务持续时间，单位秒，手动关闭任务传-1。
   */
  Duration: number
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product: string
  /**
   * 任务过滤条件，客户端IP。
   */
  Host?: string
  /**
   * 命名空间
   */
  DB?: Array<string>
  /**
   * update,insert,query,getmore,remove,killcursors,command,compressed,none
   */
  Type?: string
  /**
   * kill任务过滤条件，会话持续时长，单位秒。
   */
  Time?: number
}

/**
 * SQL Server 会话列表数据结构：{"Names":[...], "Data":[{...}, ...]}。
 */
export interface SqlServerProcessList {
  /**
   * <p>列名字段。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Names?: Array<string>
  /**
   * <p>接口返回数据详情。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<SqlServerProcessItem>
}

/**
 * 库空间统计数据。
 */
export interface SchemaSpaceData {
  /**
   * 库名。
   */
  TableSchema?: string
  /**
   * 数据空间（MB）。
   */
  DataLength?: number
  /**
   * 索引空间（MB）。
   */
  IndexLength?: number
  /**
   * 碎片空间（MB）。
   */
  DataFree?: number
  /**
   * 总使用空间（MB）。
   */
  TotalLength?: number
  /**
   * 碎片率（%）。
   */
  FragRatio?: number
  /**
   * 行数。
   */
  TableRows?: number
  /**
   * 库中所有表对应的独立物理文件大小加和（MB）。
   */
  PhysicalFileSize?: number
}

/**
 * DescribeAllUserContact请求参数结构体
 */
export interface DescribeAllUserContactRequest {
  /**
   * 服务产品类型，固定值：mysql。
   */
  Product: string
  /**
   * 联系人名数组，支持模糊搜索。
   */
  Names?: Array<string>
}

/**
 * mongodb慢查模板概览明细
 */
export interface Aggregation {
  /**
   * 平均执行时间（ms）。
   */
  AvgExecTime?: number
  /**
   * 平均扫描行数。
   */
  AvgDocsExamined?: number
  /**
   * 产生慢查次数（/天）。
   */
  SlowLogCount?: number
  /**
   * 内存排序次数。
   */
  SortCount?: number
  /**
   * 慢查模板概览。
   */
  SlowLogs?: Array<string>
}

/**
 * ModifyUserAutonomyProfile请求参数结构体
 */
export interface ModifyUserAutonomyProfileRequest {
  /**
   * 配置类型，为需要配置的功能枚举值，目前包含一下枚举值：AutonomyGlobal（自治功能全局配置）、RedisAutoScaleUp（Redis自治扩容配置）
   */
  ProfileType: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 自治功能相关配置，标准JSON字符串格式。
   */
  NewProfileInfo?: string
}

/**
 * 通知模板
 */
export interface TemplateInfo {
  /**
   * 模板id,通过接口[通知模板查询](https://cloud.tencent.com/document/product/1130/97726)获得。
   */
  TemplateId: string
  /**
   * 模板名,通过接口[通知模板查询](https://cloud.tencent.com/document/product/1130/97726)获得。
   */
  TemplateName: string
}

/**
 * redis访问命令详情
 */
export interface RedisCmdInfo {
  /**
   * redis命令
   */
  Cmd?: string
  /**
   * 命令次数
   */
  Count?: number
}

/**
 * SQL Server 单个会话详情，字段与前端会话列表页面保持精简 8 列结构，来源于 sys.dm_exec_sessions + sys.dm_exec_requests + sys.dm_exec_sql_text。
 */
export interface SqlServerProcessItem {
  /**
   * <p>会话ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: string
  /**
   * <p>登录用户名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * <p>客户端主机名或 IP。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * <p>所在数据库。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DB?: string
  /**
   * <p>命令类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Command?: string
  /**
   * <p>会话状态，如 running / sleeping / suspended。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * <p>运行时间，单位秒。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSec?: string
  /**
   * <p>当前执行的 SQL 文本。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Info?: string
}

/**
 * DescribeTopSpaceSchemaTimeSeries请求参数结构体
 */
export interface DescribeTopSpaceSchemaTimeSeriesRequest {
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 返回的Top库数量，最大值为100，默认为20。
   */
  Limit?: number
  /**
   * 筛选Top库所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。
   */
  SortBy?: string
  /**
   * 开始日期，如“2021-01-01”，最早为当日的前第29天，默认为截止日期的前第6天。
   */
  StartDate?: string
  /**
   * 截止日期，如“2021-01-01”，最早为当日的前第29天，默认为当日。
   */
  EndDate?: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeDBDiagReportContent请求参数结构体
 */
export interface DescribeDBDiagReportContentRequest {
  /**
   * 实例名
   */
  InstanceId: string
  /**
   * 异步任务ID
   */
  AsyncRequestId: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeDatabaseObjectV2返回参数结构体
 */
export interface DescribeDatabaseObjectV2Response {
  /**
   * <p>索引 DDL 列表，每项为一条 CREATE INDEX 语句，无索引时为空数组。</p>
   */
  IndexDDLs?: Array<IndexDDLInfo>
  /**
   * <p>建表 DDL 语句，对象不存在时为空串。</p>
   */
  TableDDL?: string
  /**
   * <p>表名。</p>
   */
  TableName?: string
  /**
   * <p>库名。</p>
   */
  TableSchema?: string
  /**
   * <p>表空间统计。</p>
   */
  TableStatistics?: TableStatistics
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBDiagEvents返回参数结构体
 */
export interface DescribeDBDiagEventsResponse {
  /**
   * <p>诊断事件的总数目。</p>
   */
  TotalCount?: number
  /**
   * <p>诊断事件的列表。</p>
   */
  Items?: Array<DiagHistoryEventItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisTopBigKeys请求参数结构体
 */
export interface DescribeRedisTopBigKeysRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 查询某个日期最新的任务，如2021-05-27，最早可为前30天的日期。该参数与AsyncRequestId参数不可同时为空。
   */
  Date?: string
  /**
   * 排序字段，取值包括Capacity - 内存，ItemCount - 元素数量，默认为Capacity。
   */
  SortBy?: string
  /**
   * key类型筛选条件，默认为不进行筛选，取值包括string, list, set, hash, sortedset, stream。
   */
  KeyType?: string
  /**
   * 查询数目，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 异步任务ID。当为空时，选择最近任务的ID。
   */
  AsyncRequestId?: number
  /**
   * 分片节点序号列表。当列表为空时，选择所有分片节点。
   */
  ShardIds?: Array<number | bigint>
  /**
   * 是否仅查询未设置过期时间的大Key。
当为true时，仅查询未设置过期时间的大Key，默认为false。
   */
  UnExpireKey?: boolean
}

/**
 * DeleteRedisBigKeyAnalysisTasks请求参数结构体
 */
export interface DeleteRedisBigKeyAnalysisTasksRequest {
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 待删除的异步任务ID列表。
   */
  AsyncRequestIds: Array<number | bigint>
  /**
   * 服务产品类型，支持值包括 "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * DescribeDeadLockLogs返回参数结构体
 */
export interface DescribeDeadLockLogsResponse {
  /**
   * <p>是否还有更多分页。true 表示 Offset+Limit &lt; TotalCount，客户端可用 Offset+Limit 与本次 ResultVersion 继续翻页。</p>
   */
  HasMore?: boolean
  /**
   * <p>当前查询窗口内可用的死锁事件总数（去重、关联、时间窗口过滤后）。</p>
   */
  TotalCount?: number
  /**
   * <p>结果集版本号（SHA-256 十六进制）。同一批数据在同一查询条件下保持不变；数据发生变化时版本变化。翻页必须透传。</p>
   */
  ResultVersion?: string
  /**
   * <p>死锁事件列表。按事件时间倒序排列（最近的死锁在前）。</p>
   */
  Items?: Array<DeadLockLogItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDiagDBInstances返回参数结构体
 */
export interface DescribeDiagDBInstancesResponse {
  /**
   * 实例总数。
   */
  TotalCount?: number
  /**
   * 全实例巡检状态：0：开启全实例巡检；1：未开启全实例巡检。
   */
  DbScanStatus?: number
  /**
   * 实例相关信息。
   */
  Items?: Array<InstanceInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Redis 产品会话查询特有参数。
 */
export interface DescribeProcessListRedisParams {
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset?: number
}

/**
 * CreateProxySessionKillTask请求参数结构体
 */
export interface CreateProxySessionKillTaskRequest {
  /**
   * 实例 ID。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 实列代理ID。
   */
  InstanceProxyId?: string
}

/**
 * MySQL 系列产品（mysql/cynosdb/tdstore/dcdb/mariadb）会话查询特有参数。
 */
export interface DescribeProcessListMysqlParams {
  /**
   * <p>用户名过滤条件。</p>
   */
  User?: string
  /**
   * <p>主机地址过滤条件。</p>
   */
  Host?: string
  /**
   * <p>数据库名过滤条件。</p>
   */
  Db?: string
  /**
   * <p>命令过滤条件，支持 &quot;Not Sleep&quot; 表示非睡眠连接。</p>
   */
  Command?: string
  /**
   * <p>执行时间阈值（秒）过滤条件。</p>
   */
  Time?: number
  /**
   * <p>会话ID过滤条件。</p>
   */
  Id?: number
  /**
   * <p>会话状态过滤条件。</p>
   */
  State?: string
  /**
   * <p>SQL信息过滤条件。</p>
   */
  Info?: string
  /**
   * <p>会话统计维度，目前仅支持 SqlTag。示例：[{&quot;Dimension&quot;:&quot;SqlTag&quot;,&quot;Data&quot;:[&quot;p=position&quot;,&quot;c=idCard&quot;]}]。</p>
   */
  StatDimensions?: Array<StatDimension>
}

/**
 * SchemaItem数组
 */
export interface SchemaItem {
  /**
   * 数据库名称
   */
  Schema: string
}

/**
 * DescribeSlowLogUserHostStats请求参数结构体
 */
export interface DescribeSlowLogUserHostStatsRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>查询范围的开始时间，格式: &quot;yyyy-MM-dd&#39;T&#39;HH:mm:ssXXX&quot;。</p>
   */
  StartTime: string
  /**
   * <p>查询范围的结束时间，格式: &quot;yyyy-MM-dd&#39;T&#39;HH:mm:ssXXX&quot;。</p>
   */
  EndTime: string
  /**
   * <p>服务产品类型，支持值：&quot;mysql&quot; - 云数据库 MySQL；&quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL，&quot;sqlserver&quot; - 云数据库 SQL Server，默认为&quot;mysql&quot;。</p>
   */
  Product?: string
  /**
   * <p>SQL模板的MD5值</p>
   */
  Md5?: string
  /**
   * <p>仅Redis产品使用；实例Proxy ID。</p>
   */
  InstanceProxyId?: string
  /**
   * <p>仅Redis产品使用；命令。</p>
   */
  Cmd?: string
}

/**
 * DescribeSlowLogQueryTimeStats返回参数结构体
 */
export interface DescribeSlowLogQueryTimeStatsResponse {
  /**
   * <p>符合条件的记录总数。</p>
   */
  TotalCount?: number
  /**
   * <p>慢日志 top sql 列表。</p>
   */
  Items?: Array<SqlCostDistribution>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeAlarmTemplate请求参数结构体
 */
export interface DescribeAlarmTemplateRequest {
  /**
   * 搜索字段
   */
  TemplateNameRegexp: string
  /**
   * 返回限制长度，最大值: 50，默认值: 50
   */
  Limit: number
  /**
   * 偏置，最大值: 无限制，默认值: 0
   */
  Offset: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL
   */
  Product?: string
}

/**
 * DescribeRedisCommandCostStatistics请求参数结构体
 */
export interface DescribeRedisCommandCostStatisticsRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 开始时间，如“2025-03-17T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。
   */
  StartTime: string
  /**
   * 结束时间，如“2025-03-17T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。
   */
  EndTime: string
  /**
   * 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * 监控数据（浮点型）
 */
export interface MonitorFloatMetric {
  /**
   * 指标名称。
   */
  Metric?: string
  /**
   * 指标单位。
   */
  Unit?: string
  /**
   * 指标值。
   */
  Values?: Array<number>
}

/**
 * 参与死锁的单个进程/会话。
 */
export interface DeadlockSession {
  /**
   * <p>SQL 归一化后的指纹（SHA-1 前 16 位）。去掉字面量、注释、参数名、空白差异后计算，抗字面量差异，用于聚合相同 SQL 模板。SqlText 为空时为 null。</p>
   */
  SqlFingerprint?: string
  /**
   * <p>SQL Server 登录账号，用于权限归因。可判断是 SQLAgent、业务账号还是 DBA 账号。</p>
   */
  LoginName?: string
  /**
   * <p>会话执行栈帧列表（xml 的 executionStack.frame），用于定位到存储过程内的具体语句区间。partial 事件为空数组。</p>
   */
  Frames?: Array<DeadlockFrame>
  /**
   * <p>事务隔离级别，例如 &#39;read committed (2)&#39;、&#39;repeatable read (3)&#39;、&#39;serializable (4)&#39; 等。显著影响锁形态和死锁模式。</p>
   */
  IsolationLevel?: string
  /**
   * <p>进程状态。常见值：suspended（挂起等锁）/ running / background。判断是否运行中被检测终止。</p>
   */
  ProcessStatus?: string
  /**
   * <p>客户端应用名（xml 的 clientapp）。判断连接来源，例如 SQLAgent Job、ORM、SSMS、业务服务名等。</p>
   */
  ClientApp?: string
  /**
   * <p>会话的 DEADLOCK_PRIORITY 设置。-10 表示主动降级为牺牲者候选；10 表示优先级更高。可解释为何这一方成为牺牲品。</p>
   */
  Priority?: number
  /**
   * <p>会话当前活跃的数据库名（xml 的 currentdbname）。</p>
   */
  DatabaseName?: string
  /**
   * <p>本进程当前持有的锁资源描述列表（死锁环的持有边）。格式同 LockRequest 但结尾为 &#39;holding&#39;。partial 事件为空数组。</p>
   */
  LockHold?: Array<string>
  /**
   * <p>会话最近执行的 SQL 文本（xml 的 InputBuf）。是 AI 诊断的主输入与 SqlFingerprint 的来源。</p>
   */
  SqlText?: string
  /**
   * <p>客户端主机的 IP 地址（点分十进制，来自 message.ip）。判断是否来自同一台机器、批处理源。</p>
   */
  Host?: string
  /**
   * <p>会话当前活跃的数据库 ID（xml 的 currentdb）。</p>
   */
  DatabaseId?: number
  /**
   * <p>本事务是否为牺牲事务。true 表示 SQL Server 已回滚该事务；false 表示正常提交；null 表示 XML 缺 VictimProcessIds 无法判定。</p>
   */
  IsVictim?: boolean
  /**
   * <p>等锁时长，单位毫秒。判断死锁检测延迟、事务超时的辅助指标。</p>
   */
  WaitTimeMs?: number
  /**
   * <p>事务开始时间（xml 里的 lasttranstarted，本地时间字符串，如 2026-09-16T14:58:23.840）。用于分析长事务、锁持有时长。</p>
   */
  LastTransStarted?: string
  /**
   * <p>该边对应进程的并行执行子线程 ID。</p>
   */
  ExecutionContextId?: number
  /**
   * <p>SQL Server 引擎内的进程指针，例如 process260256c7468。与 Resources.Owners/Waiters.ProcessId 拼接死锁环。partial 事件为 null。</p>
   */
  ProcessId?: string
  /**
   * <p>归一化后的客户端应用名。去掉 SQLAgent 的 JobId（16-64 位十六进制串）、Step 号、GUID、末尾进程号等易变部分，用于按应用类别聚合。</p>
   */
  ClientAppNormalized?: string
  /**
   * <p>本进程正在等待的锁资源描述列表（死锁环的等待边）。每条形如 &#39;keylock on tempdb.dbo.dl_a mode X waiting&#39;。applicationlock 会展示原始资源名（如 &#39;lock_a&#39;）。partial 事件为空数组。</p>
   */
  LockRequest?: Array<string>
  /**
   * <p>SQL Server 会话 ID。日志排查主键。</p>
   */
  SessionId?: number
}

/**
 * 实例标签信息
 */
export interface TagInfo {
  /**
   * <p>实例标签key</p>
   */
  TagKey?: string
  /**
   * <p>实例标签value</p>
   */
  TagValue?: string
}

/**
 * DescribeDBInstances返回参数结构体
 */
export interface DescribeDBInstancesResponse {
  /**
   * <p>实例列表。</p>
   */
  Items?: Array<InstanceItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单位时间间隔内的监控指标数据
 */
export interface MonitorMetricSeriesData {
  /**
   * 监控指标。
   */
  Series?: Array<MonitorMetric>
  /**
   * 监控指标对应的时间戳。（精度：秒）
   */
  Timestamp?: Array<number | bigint>
}

/**
 * 无效索引
 */
export interface IndexesToDrop {
  /**
   * 索引字符串。
   */
  IndexStr?: string
  /**
   * 索引得分。
   */
  Score?: number
  /**
   * 无效原因。
   */
  Reason?: string
  /**
   * 删除索引命令。
   */
  IndexCommand?: string
  /**
   * 索引名。
   */
  IndexName?: string
}

/**
 * DescribeDatabaseObjectV2请求参数结构体
 */
export interface DescribeDatabaseObjectV2Request {
  /**
   * <p>服务产品类型。取值：sqlserver（云数据库 Sqlserver）。</p>
   */
  Product: string
  /**
   * <p>查询对象类型。</p><p>枚举值：</p><ul><li>TableDDL： 建表+索引DDL</li><li>TableStatistics： 表空间统计</li></ul>
   */
  ObjectType: string
  /**
   * <p>实例 ID。SQLServer: mssql-xxxx。</p>
   */
  InstanceId?: string
  /**
   * <p>库名（catalog）。TableStatistics 时必填；TableDDL 时可选。</p>
   */
  TableSchema?: string
  /**
   * <p>当产品为sqlserver时，表名/视图名，支持 schema.table 格式，未带 schema 默认 dbo</p>
   */
  TableName?: string
}

/**
 * MongoDB 产品会话查询特有参数。
 */
export interface DescribeProcessListMongodbParams {
  /**
   * <p>线程的ID，用于筛选线程列表。</p>
   */
  Id?: number
  /**
   * <p>线程的操作主机地址，用于筛选线程列表。</p>
   */
  Host?: string
  /**
   * <p>线程的操作数据库，用于筛选线程列表，如果是多个使用 &#39;,&#39; 分割。</p>
   */
  Db?: string
  /**
   * <p>命令过滤条件（本地扩展参数，非 v1 官方入参）。</p>
   */
  Command?: string
  /**
   * <p>线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。</p>
   */
  Time?: number
  /**
   * <p>命令类型，如果是多个使用 &#39;,&#39; 分割。</p>
   */
  Type?: string
}

/**
 * DeleteSqlFilters请求参数结构体
 */
export interface DeleteSqlFiltersRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 限流任务ID列表。通过接口[创建实例SQL限流任务](https://cloud.tencent.com/document/product/1130/72835)获得。
   */
  FilterIds: Array<number | bigint>
  /**
   * 通过 [VerifyUserAccount](https://cloud.tencent.com/document/product/1130/72828) 获取有效期为5分钟的会话token，使用后会自动延长token有效期至五分钟后。
   */
  SessionToken?: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeDBAutonomyActions请求参数结构体
 */
export interface DescribeDBAutonomyActionsRequest {
  /**
   * 事件ID。可通过 [DescribeDBDiagHistory](https://cloud.tencent.com/document/product/1130/39559) 接口获取。
   */
  EventId: number
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * ModifyAuditService请求参数结构体
 */
export interface ModifyAuditServiceRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。
   */
  Product: string
  /**
   * 与Product保持一致。如："dcdb" ,"mariadb"。
   */
  NodeRequestType: string
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 日志保存总时长，只能是7,30,90,180,365,1095,1825。
   */
  LogExpireDay: number
  /**
   * 高频日志保存时长，只能是7,30,90,180,365,1095,1825。
   */
  HotLogExpireDay: number
}

/**
 * DescribeProcessListV2请求参数结构体
 */
export interface DescribeProcessListV2Request {
  /**
   * <p>服务产品类型，支持值包括：mysql（云数据库 MySQL）、cynosdb（云原生数据库 CynosDB）、tdstore（TDSQL TDStore）、postgres（云数据库 PostgreSQL）、mongodb（云数据库 MongoDB）、redis（云数据库 Redis）。</p>
   */
  Product: string
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>实例节点ID。</p>
   */
  InstanceNodeId?: string
  /**
   * <p>节点ID列表。</p>
   */
  NodeIds?: Array<string>
  /**
   * <p>查询数目，默认为20。</p>
   */
  Limit?: number
  /**
   * <p>是否返回统计信息。</p>
   */
  Statistics?: boolean
  /**
   * <p>MySQL系列产品(mysql, cynosdb, dcdb, mariadb, tdstore, dbbrain-mysql)特有参数。</p>
   */
  Mysql?: DescribeProcessListMysqlParams
  /**
   * <p>MongoDB特有参数。</p>
   */
  Mongodb?: DescribeProcessListMongodbParams
  /**
   * <p>PostgreSQL特有参数。</p>
   */
  Postgres?: DescribeProcessListPostgresParams
  /**
   * <p>Redis特有参数。</p>
   */
  Redis?: DescribeProcessListRedisParams
  /**
   * <p>SQL Server特有参数。</p>
   */
  Sqlserver?: DescribeProcessListSqlServerParams
}

/**
 * DescribeAuditLogFiles返回参数结构体
 */
export interface DescribeAuditLogFilesResponse {
  /**
   * 符合条件的审计日志文件个数。
   */
  TotalCount?: number
  /**
   * 审计日志文件详情。
   */
  Items?: Array<AuditLogFile>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisCmdPerfTimeSeries请求参数结构体
 */
export interface DescribeRedisCmdPerfTimeSeriesRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 开始时间，如“2025-03-17T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。
   */
  StartTime: string
  /**
   * 结束时间，如“2025-03-17T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。
   */
  EndTime: string
  /**
   * 需要分析的redis命令
   */
  CommandList: Array<string>
  /**
   * 监控指标，包括：qps,latency_p99,latency_avg,latency_max，以逗号分隔
其中：
qps          - 每秒查询率  
latency_p99  - 99分位延迟  
latency_avg  - 平均延迟  
latency_max  - 最大延迟  

   */
  Metric: string
  /**
   * Period，监控指标时间粒度，单位秒，若不提供则根据开始时间和结束时间取默认值
   */
  Period?: number
}

/**
 * 实例配置。
 */
export interface InstanceConfs {
  /**
   * 数据库巡检开关, Yes/No。
   */
  DailyInspection?: string
  /**
   * 实例概览开关，Yes/No。
   */
  OverviewDisplay?: string
  /**
   * redis大key分析的自定义分割符，仅redis使用
   */
  KeyDelimiters?: Array<string>
  /**
   * 分片节点数量。
   */
  ShardNum?: string
  /**
   * 是否开启大key周期性分析，仅redis产品有效。
   */
  AnalysisTopKey?: string
}

/**
 * DescribeDeadLockLogs请求参数结构体
 */
export interface DescribeDeadLockLogsRequest {
  /**
   * <p>服务产品类型。取值：sqlserver（云数据库 Sqlserver）。</p>
   */
  Product: string
  /**
   * <p>实例 ID。SQLServer: mssql-xxxx。</p>
   */
  InstanceId: string
  /**
   * <p>查询开始时间，格式 yyyy-MM-dd HH:mm:ss，按 UTC+8 解析；也兼容带偏移的 ISO-8601（如 2026-09-16T00:00:00+08:00）。半开区间左闭。</p><p>参数格式：2026-09-16 00:00:00</p>
   */
  StartTime: string
  /**
   * <p>查询结束时间，格式同 StartTime。EndTime 必须大于 StartTime，且总查询窗口不超过 24 小时。半开区间右开。</p><p>参数格式：2026-09-16 23:59:59</p>
   */
  EndTime: string
  /**
   * <p>分页偏移量，非负整数，默认 0。当 Offset&gt;0 时必须同时传入 ResultVersion，否则报 INVALID_PARAMETER。</p>
   */
  Offset?: number
  /**
   * <p>单页返回死锁事件数量，范围 [1, 100]。默认 20。</p>
   */
  Limit?: number
  /**
   * <p>是否在响应中包含原始死锁图 XML（XmlReport）。默认 false，避免响应体过大。仅在需要绘制完整死锁环时置 true。</p>
   */
  IncludeXml?: boolean
  /**
   * <p>结果集版本号，最大 128 字符。首次查询无需传入；翻页时必须透传首次响应中的 ResultVersion，服务端会校验结果集是否发生变化，变化时返回 RESULT_CHANGED 提示重新拉取首页。</p>
   */
  ResultVersion?: string
}

/**
 * DescribeTableSpaceDataRefreshTasksV2返回参数结构体
 */
export interface DescribeTableSpaceDataRefreshTasksV2Response {
  /**
   * <p>任务列表。</p>
   */
  Tasks?: Array<TableSpaceDataRefreshTasksTaskInfo>
  /**
   * <p>查询结果总数量。</p>
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 索引详细信息
 */
export interface IndexDDLInfo {
  /**
   * <p>索引名称。</p>
   */
  IndexName?: string
  /**
   * <p>创建索引语句。</p>
   */
  DDL?: string
}

/**
 * CancelKillTask返回参数结构体
 */
export interface CancelKillTaskResponse {
  /**
   * kill会话任务终止成功返回1。
   */
  Status: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * mongodb 会话列表 返回数据结构
 */
export interface MongoDBProcessList {
  /**
   * 列名字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  Names?: Array<string>
  /**
   * 接口返回数据详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<MongoDBProcessItem>
}

/**
 * DescribeSqlTemplate请求参数结构体
 */
export interface DescribeSqlTemplateRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 数据库名。
   */
  Schema: string
  /**
   * SQL语句。
   */
  SqlText: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeTopSpaceSchemaTimeSeries返回参数结构体
 */
export interface DescribeTopSpaceSchemaTimeSeriesResponse {
  /**
   * 返回的Top库空间统计信息的时序数据列表。
   */
  TopSpaceSchemaTimeSeries: Array<SchemaSpaceTimeSeries>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 过滤条件。可按设置的过滤条件过滤日志。
 */
export interface AuditLogFilter {
  /**
   * 客户端地址。
   */
  Host?: Array<string>
  /**
   * 数据库名称。
   */
  DBName?: Array<string>
  /**
   * 用户名。
   */
  User?: Array<string>
  /**
   * 返回行数。表示筛选返回行数大于该值的审计日志。
   */
  SentRows?: number
  /**
   * 影响行数。表示筛选影响行数大于该值的审计日志。
   */
  AffectRows?: number
  /**
   * 执行时间。单位为：µs。表示筛选执行时间大于该值的审计日志。
   */
  ExecTime?: number
}

/**
 * EXPLAIN 输出结果。Names 为 EXPLAIN 列名顺序，Data 为按行展开的执行计划数据。
 */
export interface SqlExplainResultV2 {
  /**
   * <p>EXPLAIN 列名顺序，与 Data 中每一行的字段一一对应。</p>
   */
  Names?: Array<string>
  /**
   * <p>执行计划行列表。</p>
   */
  Data?: Array<SqlExplainRowV2>
}

/**
 * DescribeTopSpaceTablesV2请求参数结构体
 */
export interface DescribeTopSpaceTablesV2Request {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，支持值包括：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）。</p>
   */
  Product: string
  /**
   * <p>查询日期，格式：yyyy-MM-dd。默认当天。</p>
   */
  Date?: string
  /**
   * <p>排序字段。MySQL/PG/TDSQL 系列支持：PhysicalFileSize/DataLength/IndexLength/TotalLength/DataFree/FragRatio/TableRows，默认 PhysicalFileSize。MongoDB 支持：Collection.CollectionSize/Collection.StorageSize/Collection.Size/Collection.AvgObjSize/Collection.Count/Collection.TotalIndexSize，默认 Collection.CollectionSize。</p>
   */
  SortBy?: string
  /**
   * <p>返回数量，默认20，最大100。</p>
   */
  Limit?: number
}

/**
 * MongoDB 产品表空间数据对象。对应 V1 底层返回的顶层包装结构，包含集合级空间明细数组 SpaceSchemas 与外层采集时间戳 Timestamp。
 */
export interface MongodbSpaceObjectItem {
  /**
   * <p>集合级空间明细数组。每项含顶层标识字段（AppId/InstanceId/Db/Timestamp/SizeOnDisk）与嵌套 Collection 明细。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SpaceSchemas?: Array<MongoDBTableSpaceItem>
  /**
   * <p>数据采集时间戳（秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
}

/**
 * 阻塞树，一棵阻塞链的完整视图。一棵树的定义：同一(instanceId, monitorLoop)下，通过blocker/blocked边可达构成的一个连通分量。根节点是入度为0的会话（即从未被任何会话阻塞的头blocker）。一个monitorLoop可能对应多棵独立阻塞树。
 */
export interface BlockingChainTree {
  /**
   * <p>监控轮次ID（同一实例内唯一标识一次采集快照，同一快照可包含多棵独立阻塞树）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorLoop?: string
  /**
   * <p>阻塞发生所在的数据库名称（整条链路隶属同一 database，放在树级返回一次即可）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatabaseName?: string
  /**
   * <p>头阻塞会话ID（对应 SQL Server sys.dm_exec_sessions.session_id，即 SPID）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingSessionId?: number
  /**
   * <p>头阻塞会话事务ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingTransactionId?: number
  /**
   * <p>头阻塞会话数据库用户。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingLoginName?: string
  /**
   * <p>头阻塞会话客户端主机。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingHostName?: string
  /**
   * <p>头阻塞会话客户端应用名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingClientApp?: string
  /**
   * <p>头阻塞会话运行时状态（SQL Server sys.dm_exec_sessions.status 文本），常见取值：running / sleeping / suspended / background。sleeping + BlockingTranCount&gt;0 是 C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingStatus?: string
  /**
   * <p>头阻塞会话事务隔离级别（SQL Server 原生取值：read uncommitted / read committed / repeatable read / serializable / snapshot）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingIsolationLevel?: string
  /**
   * <p>头阻塞会话当前显式事务嵌套层数（XEvent trancount）。&gt;0 表示持有显式事务；与 BlockingStatus=sleeping 组合是 C2_SLEEPING_UNCOMMITTED（休眠会话持未提交事务）的直接证据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingTranCount?: number
  /**
   * <p>头阻塞会话正在执行的 SQL 原文（对应 DBCC INPUTBUFFER 返回内容，单条最长 16KB，超长截断）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingInputBuffer?: string
  /**
   * <p>头阻塞SQL归一化模板。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingSqlTemplate?: string
  /**
   * <p>头阻塞SQL模板MD5。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingSqlMd5?: string
  /**
   * <p>头阻塞会话自身的等待时长（毫秒，来自XML blocking-process/process的waittime属性）。多数场景为0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BlockingWaitTimeMs?: number
  /**
   * <p>根因分类。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RootCause?: string
  /**
   * <p>根因分类的可读中文描述（服务端已完成中文化，前端可直接展示；与 RootCause 代号一一对应；未识别或空值统一返回“未识别”）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RootCauseDesc?: string
  /**
   * <p>该链路阻塞事件的起始时间（该树内__time最小值），格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>该链路阻塞事件的结束时间（该树内__time最大值），格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>该链路最长等待时长（毫秒），作为链路影响时长。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DurationMs?: number
  /**
   * <p>该链路被阻塞会话数（等价于树节点数-1，即受影响会话数）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChainLength?: number
  /**
   * <p>树深度（根节点为0，最长路径的深度）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ChainDepth?: number
  /**
   * <p>被阻塞节点子树（可能为空，也可能多叉或多层）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Details?: Array<BlockingChainNode>
}

/**
 * CreateUserAutonomyProfile返回参数结构体
 */
export interface CreateUserAutonomyProfileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeProxySessionKillTasks请求参数结构体
 */
export interface DescribeProxySessionKillTasksRequest {
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * kill 会话异步任务 ID,  接口 CreateProxySessionKillTask 调用成功后获取。
   */
  AsyncRequestIds: Array<number | bigint>
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * ModifyAlarmPolicy返回参数结构体
 */
export interface ModifyAlarmPolicyResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateRedisBigKeyAnalysisTask请求参数结构体
 */
export interface CreateRedisBigKeyAnalysisTaskRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，支持值包括 &quot;redis&quot; - 云数据库 Redis。</p>
   */
  Product: string
  /**
   * <p>分片节点序号列表。当列表为空时，选择所有分片节点。</p>
   */
  ShardIds?: Array<number | bigint>
  /**
   * <p>Top Key前缀的分隔符列表。<br>目前仅支持以下分割符：[&quot;,&quot;, &quot;;&quot;, &quot;:&quot;, &quot;_&quot;, &quot;-&quot;, &quot;+&quot;, &quot;@&quot;, &quot;=&quot;, &quot;|&quot;, &quot;#&quot;, &quot;.&quot;]，当列表为空时，默认选择所有分隔符。</p>
   */
  KeyDelimiterList?: Array<string>
  /**
   * <p>历史备份文件ID</p>
   */
  BackupId?: string
}

/**
 * 实时会话访问来源详情。
 */
export interface SessionItem {
  /**
   * <p>访问来源。</p>
   */
  Ip?: string
  /**
   * <p>当前访问来源活跃连接数</p>
   */
  ActiveConn?: string
  /**
   * <p>当前访问来源总连接数</p>
   */
  AllConn?: number
  /**
   * <p>是否为内网ip</p>
   */
  IsInternalIp?: boolean
}

/**
 * 等待该锁资源的进程列表（死锁环的等待边）。
 */
export interface WaiterItem {
  /**
   * <p>该边持有或申请的锁模式。</p>
   */
  Mode?: string
  /**
   * <p>并行执行子线程 ID。0 表示主线程；大于 0 表示并行计划的 worker。SessionId + ExecutionContextId 组合可唯一区分并行执行下的 worker。</p>
   */
  ExecutionContextId?: number
  /**
   * <p>进程内部指针，对应 Transactions[].Processes[].ProcessId。</p>
   */
  ProcessId?: string
  /**
   * <p>该边对应进程的 SPID，便于前端直接展示无需回查。</p>
   */
  SessionId?: number
  /**
   * <p>仅 Waiters 边有值。常见值：wait（普通等待）/ convert（锁转换，如从 S 升级到 X）。owner 边无此字段。</p>
   */
  RequestType?: string
}

/**
 * 自治事件详情
 */
export interface AutonomyEventVo {
  /**
   * 自治事件ID。
   */
  EventId?: number
  /**
   * 自治事件类型：支持RunningAutoRecovery，RedisAutoScale
   */
  Type?: string
  /**
   * 自治事件状态：支持 RUNNING，FINISHED，TERMINATED
   */
  Status?: string
  /**
   * 触发原因。
   */
  Reason?: string
  /**
   * 自治任务触发时间。
   */
  TriggerTime?: number
  /**
   * 自治任务最后触发时间。
   */
  LastTriggerTime?: number
  /**
   * 自治任务创建时间。
   */
  CreateTime?: number
  /**
   * 自治任务更新时间。
   */
  UpdateTime?: number
  /**
   * 自治任务完成时间；非结束状态的时候，该值无意义。
   */
  FinishTime?: number
}

/**
 * 展示 redis kill 会话任务状态。
 */
export interface TaskInfo {
  /**
   * 异步任务 ID。
   */
  AsyncRequestId?: number
  /**
   * 当前实例所有 proxy 列表。
   */
  InstProxyList?: Array<string>
  /**
   * 当前实例所有 proxy 数量。
   */
  InstProxyCount?: number
  /**
   * 任务创建时间。
   */
  CreateTime?: string
  /**
   * 任务启动时间。
   */
  StartTime?: string
  /**
   * 任务的状态，支持的取值包括："created" - 新建；"chosen" - 待执行； "running" - 执行中；"failed" - 失败；"finished" - 已完成。
   */
  TaskStatus?: string
  /**
   * 完成 kill 任务的 proxyId。
   */
  FinishedProxyList?: Array<string>
  /**
   * kill 任务实行失败的 proxyId。
   */
  FailedProxyList?: Array<string>
  /**
   * 任务结束时间。
   */
  EndTime?: string
  /**
   * 任务执行进度。
   */
  Progress?: number
  /**
   * 实例 ID。
   */
  InstanceId?: string
}

/**
 * DescribeMongoDBProcessList请求参数结构体
 */
export interface DescribeMongoDBProcessListRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，支持值：mongodb</p>
   */
  Product: string
  /**
   * <p>线程的ID，用于筛选线程列表。</p>
   */
  ID?: number
  /**
   * <p>线程的操作主机地址，用于筛选线程列表。</p>
   */
  Host?: string
  /**
   * <p>线程的操作数据库，用于筛选线程列表,如果是多个 使用 &#39;,&#39;  分割</p>
   */
  DB?: string
  /**
   * <p>命令类型 ,如果是多个 使用 &#39;,&#39;  分割</p>
   */
  Type?: string
  /**
   * <p>线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。</p>
   */
  Time?: number
  /**
   * <p>返回数量，默认20。</p>
   */
  Limit?: number
}

/**
 * 联系人contact描述。
 */
export interface ContactItem {
  /**
   * 联系人id。
   */
  Id?: number
  /**
   * 联系人姓名。
   */
  Name?: string
  /**
   * 联系人绑定的邮箱。
   */
  Mail?: string
}

/**
 * DescribeDBSpaceStatus请求参数结构体
 */
export interface DescribeDBSpaceStatusRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。(备注，dcdb的InstanceId 要求使用 <code>ClusterId&amp;InstanceId</code>代替)</p>
   */
  InstanceId: string
  /**
   * <p>时间段天数，截止日期为当日，默认为7天。</p>
   */
  RangeDays?: number
  /**
   * <p>服务产品类型，支持值包括： &quot;mysql&quot; - 云数据库 MySQL， &quot;cynosdb&quot; - 云数据库 CynosDB  for MySQL，&quot;mongodb&quot; - 云数据库 MongoDB，&quot;dcdb&quot; -（TDSQL MySQL 版）、&quot;mariadb&quot; -（TDSQL MariaDB 版）、&quot;tdstore&quot; - 云数据库TDSQL Boundless，默认为&quot;mysql&quot;。</p>
   */
  Product?: string
}

/**
 * 告警规则
 */
export interface AlarmsRules {
  /**
   * 间隔
   */
  Interval: number
  /**
   * 告警名
   */
  Name: string
  /**
   * 指标
   */
  Metric: string
  /**
   * 操作符
   */
  Operator: string
  /**
   * 等级 
fatal-致命
critical-严重
warning-告警
information-通知

   */
  Severity: string
  /**
   * 指标值
   */
  Value?: number
}

/**
 * 死锁涉及的锁资源节点。Owners（持有边）+ Waiters（等待边）与 Transactions[].Processes[] 关联，构成完整死锁环。
 */
export interface DeadlockResource {
  /**
   * <p>锁资源对应的索引名。keylock/ridlock 尤为重要，可判断索引设计是否合理。</p>
   */
  IndexName?: string
  /**
   * <p>分区 HoBT ID（从 Attributes.hobtid 抽出）。分区表死锁排查必需字段，可定位到具体物理分区。</p>
   */
  PartitionId?: string
  /**
   * <p>等待该锁资源的进程列表（死锁环的等待边）。</p>
   */
  Waiters?: Array<WaiterItem>
  /**
   * <p>锁资源类型。常见值：keylock / pagelock / objectlock / ridlock / applicationlock / exchangeEvent 等。</p>
   */
  Kind?: string
  /**
   * <p>锁模式。常见值：X（排他）/ U（更新）/ S（共享）/ IX / IU / RangeS-U / RangeX-X 等。</p>
   */
  Mode?: string
  /**
   * <p>关联对象 ID（从 Attributes.associatedObjectId 抽出）。ObjectName 为空时可用于兜底定位对象。</p>
   */
  AssociatedObjectId?: string
  /**
   * <p>SQL Server 引擎内的锁资源指针，例如 lock26054644a80。环内节点唯一标识，串联 Owners/Waiters。</p>
   */
  Id?: string
  /**
   * <p>锁资源对应的数据库对象名，格式 &#39;数据库.架构.表&#39;，例如 tempdb.dbo.dl_a。applicationlock 无此字段。</p>
   */
  ObjectName?: string
  /**
   * <p>持有该锁资源的进程列表（死锁环的持有边）。</p>
   */
  Owners?: Array<OwnerItem>
}

/**
 * CreateTableSpaceDataRefreshTaskV2返回参数结构体
 */
export interface CreateTableSpaceDataRefreshTaskV2Response {
  /**
   * <p>AsyncRequestId（字段详细说明待补充）</p>
   */
  AsyncRequestId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CancelKillTask请求参数结构体
 */
export interface CancelKillTaskRequest {
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeDatabaseAutonomyStatus返回参数结构体
 */
export interface DescribeDatabaseAutonomyStatusResponse {
  /**
   * <p>自治功能开关状态。取值：0（关闭）、1（开启）。</p>
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDBDiagReportUrls请求参数结构体
 */
export interface CreateDBDiagReportUrlsRequest {
  /**
   * <p>服务产品类型，支持值包括：&quot;mysql&quot; - 云数据库 MySQL，&quot;redis&quot; - 云数据库 Redis，&quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL，&quot;mongodb&quot; - 云数据库 MongoDB，&quot;postgres&quot; - 云数据库 PostgreSQL。</p>
   */
  Product: string
  /**
   * <p>异步任务ID列表。</p>
   */
  AsyncRequestIds: Array<number | bigint>
}

/**
 * 实例诊断历史事件
 */
export interface DiagHistoryEventItem {
  /**
   * 诊断类型。支持值包括"高危账号","自增键耗尽","连接性检查","CPU利用率","死锁","全表扫描","高并发/压力请求","预编译语句过多","内存利用率","Metadata lock","磁盘超限","内存超限","只读锁","只读实例剔除","行锁","活跃会话","慢SQL","数据库快照","磁盘空间利用率","执行计划变化","主从切换","Table open cache命中率低","大表","事务未提交","事务导致复制延迟"等。
   */
  DiagType?: string
  /**
   * 结束时间。
   */
  EndTime?: string
  /**
   * 开始时间。
   */
  StartTime?: string
  /**
   * 事件唯一ID 。
   */
  EventId?: number
  /**
   * 严重程度。严重程度分为5级，按影响程度从高至低分别为：1：致命，2：严重，3：告警，4：提示，5：健康。
   */
  Severity?: number
  /**
   * 诊断概要。
   */
  Outline?: string
  /**
   * 诊断项说明。
   */
  DiagItem?: string
  /**
   * 实例 ID 。
   */
  InstanceId?: string
  /**
   * 保留字段。
   */
  Metric?: string
  /**
   * 地域。
   */
  Region?: string
  /**
   * 集群ID。
   */
  ClusterId?: string
  /**
   * 集群名称。
   */
  ClusterName?: string
  /**
   * vip地址。
   */
  Vip?: string
  /**
   * vip端口。
   */
  Vport?: number
}

/**
 * DescribeRedisUnExpiredKeyStatistics返回参数结构体
 */
export interface DescribeRedisUnExpiredKeyStatisticsResponse {
  /**
   * 全量Key的聚合分布信息列表。
   */
  SeriesData?: Array<RedisGlobalKeyInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateKillTask请求参数结构体
 */
export interface CreateKillTaskRequest {
  /**
   * kill会话任务的关联实例ID。
   */
  InstanceId: string
  /**
   * 任务持续时间，单位秒，手动关闭任务传-1。
   */
  Duration: number
  /**
   * 任务过滤条件，客户端IP。
   */
  Host?: string
  /**
   * 任务过滤条件，数据库库名,多个","隔开。
   */
  DB?: string
  /**
   * 任务过滤条件，相关命令，多个","隔开。
   */
  Command?: string
  /**
   * 任务过滤条件，支持单条件前缀匹配。
   */
  Info?: string
  /**
   * 任务过滤条件，支持多个关键字匹配，与Info参数互斥。
   */
  Infos?: Array<string>
  /**
   * 任务过滤条件，用户类型。
   */
  User?: string
  /**
   * 任务过滤条件，会话持续时长，单位秒。
   */
  Time?: number
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeRedisCmdPerfTimeSeries返回参数结构体
 */
export interface DescribeRedisCmdPerfTimeSeriesResponse {
  /**
   * redis命令延迟趋势
   */
  CmdPerfList?: Array<CmdPerfInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 热key分析返回信息
 */
export interface TopHotKeys {
  /**
   * 访问频次。
   */
  Count?: number
  /**
   * 热Key所属数据库。
   */
  Db?: string
  /**
   * Redis节点。
   */
  InstanceNodeId?: string
  /**
   * 热Key。
   */
  Key?: string
  /**
   * 数据类型。
   */
  Type?: string
}

/**
 * CreateMailProfile请求参数结构体
 */
export interface CreateMailProfileRequest {
  /**
   * 邮件配置内容。
   */
  ProfileInfo: ProfileInfo
  /**
   * 配置级别，支持值包括："User" - 用户级别，"Instance" - 实例级别，其中数据库巡检邮件配置为用户级别，定期生成邮件配置为实例级别。
   */
  ProfileLevel: string
  /**
   * 配置名称，需要保持唯一性，数据库巡检邮件配置名称自拟；定期生成邮件配置命名格式："scheduler_" + {instanceId}，如"scheduler_cdb-test"。
   */
  ProfileName: string
  /**
   * 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。
   */
  ProfileType: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。
   */
  Product: string
  /**
   * 配置绑定的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。当配置级别为"Instance"时需要传入且只能为一个实例；当配置级别为“User”时，此参数不填。
   */
  BindInstanceIds?: Array<string>
}

/**
 * 邮件发送配置
 */
export interface MailConfiguration {
  /**
   * 是否开启邮件发送: 0, 否; 1, 是。
   */
  SendMail: number
  /**
   * 地域配置, 如["ap-guangzhou", "ap-shanghai"]。巡检的邮件发送模板，配置需要发送巡检邮件的地域；订阅的邮件发送模板，配置当前订阅实例的所属地域。
   */
  Region: Array<string>
  /**
   * 包含的健康等级，包括值：HEALTH-健康，SUB_HEALTH-亚健康，RISK-风险，HIGH_RISK-高危。
   */
  HealthStatus: Array<string>
  /**
   * 联系人id, 联系人/联系组不能都为空。
   */
  ContactPerson?: Array<number | bigint>
  /**
   * 联系组id, 联系人/联系组不能都为空。
   */
  ContactGroup?: Array<number | bigint>
}

/**
 * 执行计划字段说明项。提供 EXPLAIN / VisualExplain 输出中各字段的中文释义，便于前端在展示可视化执行计划时进行翻译。
 */
export interface SqlExplainFieldDescV2 {
  /**
   * <p>字段英文名，与 Explain / VisualExplain 中出现的字段一致，例如 access_type、key、rows。</p>
   */
  Field?: string
  /**
   * <p>字段中文释义。</p>
   */
  Desc?: string
}

/**
 * 表统计信息明细
 */
export interface TableStatistics {
  /**
   * <p>表名。</p>
   */
  TableName?: string
  /**
   * <p>Schema 名。</p>
   */
  TableSchema?: string
  /**
   * <p>库名（catalog）。</p>
   */
  DatabaseName?: string
  /**
   * <p>存储引擎。</p>
   */
  Engine?: string
  /**
   * <p>数据空间。</p><p>单位：MB</p>
   */
  DataLength?: number
  /**
   * <p>索引空间。</p><p>单位：MB</p>
   */
  IndexLength?: number
  /**
   * <p>总分配空间。</p><p>单位：MB</p>
   */
  TotalLength?: number
  /**
   * <p>已用空间。</p><p>单位：MB</p>
   */
  UsedLength?: number
  /**
   * <p>碎片空间。</p><p>单位：MB</p>
   */
  DataFree?: number
  /**
   * <p>行数。</p>
   */
  TableRows?: number
  /**
   * <p>碎片率（%）。</p>
   */
  FragRatio?: number
  /**
   * <p>物理文件大小。</p><p>单位：MB</p>
   */
  PhysicalFileSize?: number
}

/**
 * DescribeSqlFilters返回参数结构体
 */
export interface DescribeSqlFiltersResponse {
  /**
   * 限流任务总数目。
   */
  TotalCount?: number
  /**
   * 限流任务列表。
   */
  Items?: Array<SQLFilter>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CloseAuditService返回参数结构体
 */
export interface CloseAuditServiceResponse {
  /**
   * 0-关闭审计成功，非0关闭审计失败。
   */
  TaskId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTableSpaceDataRefreshTasksV2请求参数结构体
 */
export interface DescribeTableSpaceDataRefreshTasksV2Request {
  /**
   * <p>服务产品类型，mysql, cynosdb, dcdb, mariadb, postgres, mongodb, tdstore, sqlserver</p>
   */
  Product: string
  /**
   * <p>集群 ID（dcdb 产品场景使用，与 InstanceId 二选一）。</p>
   */
  ClusterId?: string
  /**
   * <p>实例 ID，可选；为空时按用户维度查询。</p>
   */
  InstanceId?: string
  /**
   * <p>AsyncRequestIds（字段详细说明待补充）</p>
   */
  AsyncRequestIds?: Array<number | bigint>
  /**
   * <p>TaskStatuses（字段详细说明待补充）</p>
   */
  TaskStatuses?: Array<string>
  /**
   * <p>任务创建时间起始（含），格式 yyyy-MM-dd HH:mm:ss。</p>
   */
  StartTime?: string
  /**
   * <p>任务创建时间结束（含），格式 yyyy-MM-dd HH:mm:ss。</p>
   */
  EndTime?: string
  /**
   * <p>默认 CreateTime。</p>
   */
  OrderBy?: string
  /**
   * <p>默认 DESC。</p>
   */
  OrderDirection?: string
  /**
   * <p>查询开始位置（偏移量），默认 0。</p>
   */
  Offset?: number
  /**
   * <p>列表查询数量，默认 10。</p>
   */
  Limit?: number
}

/**
 * 用户配置的相关信息，包括邮件配置。
 */
export interface UserProfile {
  /**
   * 配置的id。
   */
  ProfileId?: string
  /**
   * 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。
   */
  ProfileType?: string
  /**
   * 配置级别，支持值包括："User" - 用户级别，"Instance" - 实例级别，其中数据库巡检邮件配置为用户级别，定期生成邮件配置为实例级别。
   */
  ProfileLevel?: string
  /**
   * 配置名称。
   */
  ProfileName?: string
  /**
   * 配置详情。
   */
  ProfileInfo?: ProfileInfo
}

/**
 * DescribeProxyProcessStatistics返回参数结构体
 */
export interface DescribeProxyProcessStatisticsResponse {
  /**
   * 实时会话统计详情。
   */
  ProcessStatistics?: ProcessStatistic
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSqlFilter请求参数结构体
 */
export interface CreateSqlFilterRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * SQL语句的类型，取值包括SELECT, UPDATE, DELETE, INSERT, REPLACE。
其中：
SELECT   - 查询  
UPDATE   - 更新  
DELETE   - 删除  
INSERT   - 插入  
REPLACE  - 替换
   */
  SqlType: string
  /**
   * 关键字，用于筛选SQL语句，多个关键字用英文逗号分隔，逗号不能作为关键词，多个关键词之间的关系为“逻辑与”。
   */
  FilterKey: string
  /**
   * 最大并发度，取值不能小于0，如果该值设为 0，则表示限制所有匹配的SQL执行。
   */
  MaxConcurrency: number
  /**
   * 限流时长，单位秒，支持-1和小于2147483647的正整数，-1表示永不过期。
   */
  Duration: number
  /**
   * 通过 [VerifyUserAccount](https://cloud.tencent.com/document/product/1130/72828) 获取有效期为5分钟的会话token，使用后会自动延长token有效期至五分钟后。
   */
  SessionToken?: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeDBAuditLogs返回参数结构体
 */
export interface DescribeDBAuditLogsResponse {
  /**
   * <p>满足条件的总条数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>过滤后记录数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FilteredRecords?: number
  /**
   * <p>Proxy 层审计日志列表。LogType=Proxy 或 All 时返回，字段结构参见 AuditProxyLogItem。</p>
   */
  ProxyLogs?: Array<AuditProxyLogItem>
  /**
   * <p>DB 层审计日志列表。LogType=DB 或 All 时返回，字段结构参见 AuditDBLogItem。</p>
   */
  DBLogs?: Array<AuditDBLogItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SQL Server 产品空间对象项。字段结构与 MysqlSpaceObjectItem 同构，无 FragRatio / PhysicalFileSize。库级查询额外返回 LogLength（日志空间，MB），恒等式：DataLength + LogLength = TotalLength。
 */
export interface SqlServerSpaceObjectItem {
  /**
   * 数据库名。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableSchema?: string
  /**
   * 表名（Level=TABLE 时返回），库内限定名 schema.table。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * 存储引擎标识（Level=TABLE 时返回），固定为 SqlServer。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Engine?: string
  /**
   * 表状态（仅单表查询返回；取值：-1 库表最新一次采集不到或实例超限不拉取，0 正在拉取，1 拉取完成；该字段仅针对实例级别）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableStatus?: number
  /**
   * 行数。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableRows?: number
  /**
   * 总使用空间（MB）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalLength?: number
  /**
   * 数据空间（MB）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLength?: number
  /**
   * 索引空间（MB）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexLength?: number
  /**
   * 日志空间（MB），SQL Server 库级查询独有指标；恒等式：DataLength + LogLength = TotalLength。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogLength?: number
  /**
   * 碎片空间（MB），对应保留空洞 reserved-used。
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFree?: number
}

/**
 * 会话统计维度定义。
 */
export interface StatDimension {
  /**
   * <p>维度名称，目前仅支持：SqlTag。</p>
   */
  Dimension: string
  /**
   * <p>SQL 标签过滤与统计信息。示例：[&quot;p=position&quot;,&quot;c=idCard&quot;]。</p>
   */
  Data?: Array<string>
}

/**
 * 查询实例列表，返回实例的相关信息的对象。
 */
export interface InstanceInfo {
  /**
   * 实例ID。
   */
  InstanceId?: string
  /**
   * 实例名称。
   */
  InstanceName?: string
  /**
   * 实例所属地域。
   */
  Region?: string
  /**
   * 健康得分。
   */
  HealthScore?: number
  /**
   * 所属产品。
   */
  Product?: string
  /**
   * 异常事件数量。
   */
  EventCount?: number
  /**
   * 实例类型：1:MASTER；2:DR，3：RO，4:SDR。
   */
  InstanceType?: number
  /**
   * 核心数。
   */
  Cpu?: number
  /**
   * 内存，单位MB。
   */
  Memory?: number
  /**
   * 硬盘存储，单位GB。
   */
  Volume?: number
  /**
   * 数据库版本。
   */
  EngineVersion?: string
  /**
   * 内网地址。
   */
  Vip?: string
  /**
   * 内网端口。
   */
  Vport?: number
  /**
   * 接入来源。
   */
  Source?: string
  /**
   * 分组ID。
   */
  GroupId?: string
  /**
   * 分组组名。
   */
  GroupName?: string
  /**
   * 实例状态：0：发货中；1：运行正常；4：销毁中；5：隔离中。
   */
  Status?: number
  /**
   * 子网统一ID。
   */
  UniqSubnetId?: string
  /**
   * cdb类型。
   */
  DeployMode?: string
  /**
   * cdb实例初始化标志：0：未初始化；1：已初始化。
   */
  InitFlag?: number
  /**
   * 任务状态。
   */
  TaskStatus?: number
  /**
   * 私有网络统一ID。
   */
  UniqVpcId?: string
  /**
   * 实例巡检/概览的状态。
   */
  InstanceConf?: InstanceConfs
  /**
   * 资源到期时间。
   */
  DeadlineTime?: string
  /**
   * 是否是DBbrain支持的实例。
   */
  IsSupported?: boolean
  /**
   * 实例安全审计日志开启状态：ON： 安全审计开启；OFF： 未开启安全审计。
   */
  SecAuditStatus?: string
  /**
   * 实例审计日志开启状态，ALL_AUDIT： 开启全审计；RULE_AUDIT： 开启规则审计；UNBOUND： 未开启审计。
   */
  AuditPolicyStatus?: string
  /**
   * 实例审计日志运行状态：normal： 运行中； paused： 欠费暂停。
   */
  AuditRunningStatus?: string
  /**
   * 内网vip。
   */
  InternalVip?: string
  /**
   * 内网port。
   */
  InternalVport?: number
  /**
   * 创建时间。
   */
  CreateTime?: string
  /**
   * 所属集群ID（仅对集群数据库产品该字段非空，如TDSQL-C）。
   */
  ClusterId?: string
  /**
   * 所属集群名称（仅对集群数据库产品该字段非空，如TDSQL-C）。
   */
  ClusterName?: string
  /**
   * 自建MySQL的Agent状态，"not_deployed" - 未部署，"deploying" - 部署中，"connected" - 连接正常，"deploy_failed" - 连接失败，"monitoring" - 连接正常，"stopped" - 暂停连接，"connect_failed" - 连接失败，unknown - 未知。
   */
  AgentStatus?: string
  /**
   * 自建MySQL的实例状态，"not_attached" - 未连接，"attached" - 连接正常，"failed" - 连接失败，"stopped" - 停止监控，unknown- 未知。
   */
  InstanceStatus?: string
}

/**
 * DescribeAuditInstanceList请求参数结构体
 */
export interface DescribeAuditInstanceListRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。
   */
  Product: string
  /**
   * NodeRequestType主要标识数据库产品类型，与Product保持一致。如："dcdb" ,"mariadb"。
   */
  NodeRequestType: string
  /**
   * 审计状态标识，0-未开通审计；1-已开通审计，默认为0。
   */
  AuditSwitch?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 查询数目，默认为20，最大为100。
   */
  Limit?: number
  /**
   * 查询实例的搜索条件。Name包括：InstanceId， InstanceName。
   */
  Filters?: Array<AuditInstanceFilter>
}

/**
 * DescribeTopSpaceSchemasV2请求参数结构体
 */
export interface DescribeTopSpaceSchemasV2Request {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，支持值包括：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）、dcdb（TDSQL MySQL 版）、tdsql（TDSQL）、mariadb（云数据库 MariaDB）。</p>
   */
  Product: string
  /**
   * <p>查询日期，格式：yyyy-MM-dd。默认当天。</p>
   */
  Date?: string
  /**
   * <p>排序字段。MySQL/PG/TDSQL 系列支持：DataLength/IndexLength/TotalLength/DataFree/FragRatio/TableRows，默认 DataLength。MongoDB 支持：StorageSize/Size/AvgObjSize/Count/TotalIndexSize/DataFree，默认 StorageSize。</p>
   */
  SortBy?: string
  /**
   * <p>返回数量，默认20，最大100。</p>
   */
  Limit?: number
}

/**
 * VerifyUserAccount返回参数结构体
 */
export interface VerifyUserAccountResponse {
  /**
   * 会话token，有效期为5分钟。
   */
  SessionToken?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSqlFilters请求参数结构体
 */
export interface DescribeSqlFiltersRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 任务ID列表，用于筛选任务列表。
   */
  FilterIds?: Array<number | bigint>
  /**
   * 任务状态列表，用于筛选任务列表，取值包括RUNNING - 运行中, FINISHED - 已完成, TERMINATED - 已终止。
   */
  Statuses?: Array<string>
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 返回数量，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DeleteSecurityAuditLogExportTasks请求参数结构体
 */
export interface DeleteSecurityAuditLogExportTasksRequest {
  /**
   * 安全审计组Id。
   */
  SecAuditGroupId: string
  /**
   * 日志导出任务Id列表，接口会忽略不存在或已删除的任务Id。
   */
  AsyncRequestIds: Array<number | bigint>
  /**
   * 服务产品类型，支持值： "mysql" - 云数据库 MySQL。
   */
  Product: string
}

/**
 * 安全审计日志导出任务信息
 */
export interface SecLogExportTaskInfo {
  /**
   * 异步任务Id。
   */
  AsyncRequestId?: number
  /**
   * 任务开始时间。
   */
  StartTime?: string
  /**
   * 任务结束时间。
   */
  EndTime?: string
  /**
   * 任务创建时间。
   */
  CreateTime?: string
  /**
   * 任务状态。
   */
  Status?: string
  /**
   * 任务执行进度。
   */
  Progress?: number
  /**
   * 导出日志开始时间。
   */
  LogStartTime?: string
  /**
   * 导出日志结束时间。
   */
  LogEndTime?: string
  /**
   * 日志文件总大小，单位KB。
   */
  TotalSize?: number
  /**
   * 风险等级列表。0 无风险；1 低风险；2 中风险；3 高风险。
   */
  DangerLevels?: Array<number | bigint>
}

/**
 * DescribeNoPrimaryKeyTables返回参数结构体
 */
export interface DescribeNoPrimaryKeyTablesResponse {
  /**
   * 无主键表总数。
   */
  NoPrimaryKeyTableCount?: number
  /**
   * 与昨日扫描无主键表的差值，正数为增加，负数为减少，0为无变化。
   */
  NoPrimaryKeyTableCountDiff?: number
  /**
   * 记录的无主键表总数（不超过无主键表总数），可用于分页查询。
   */
  NoPrimaryKeyTableRecordCount?: number
  /**
   * 无主键表列表。
   */
  NoPrimaryKeyTables?: Array<Table>
  /**
   * 采集时间戳（秒）。
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIndexRecommendAggregationSlowLogs返回参数结构体
 */
export interface DescribeIndexRecommendAggregationSlowLogsResponse {
  /**
   * 查询实例慢查询聚合结果。
   */
  Aggregation?: Aggregation
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeMailProfile返回参数结构体
 */
export interface DescribeMailProfileResponse {
  /**
   * 邮件配置详情。
   */
  ProfileList?: Array<UserProfile>
  /**
   * 邮件配置总数。
   */
  TotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeIndexRecommendInfo返回参数结构体
 */
export interface DescribeIndexRecommendInfoResponse {
  /**
   * 索引推荐的集合数量。
   */
  CollectionNum?: number
  /**
   * 索引推荐的索引数量。
   */
  IndexNum?: number
  /**
   * 索引项。
   */
  Items?: Array<MongoDBIndex>
  /**
   * 优化级别，1-4，优先级从高到低。
   */
  Level?: number
  /**
   * 历史优化数。
   */
  Optimized?: number
  /**
   * 累计优化条数。
   */
  OptimizedCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实时会话详情。
 */
export interface Process {
  /**
   * 会话 ID。
   */
  Id?: number
  /**
   * 访问来源，IP 地址和端口号。
格式：IP:Port
   */
  Address?: string
  /**
   * 文件描述符。
   */
  FileDescriptor?: number
  /**
   * 会话名称，使用 CLIENT SETNAME 命令设置。
   */
  Name?: string
  /**
   * 最后一次执行的命令。
   */
  LastCommand?: string
  /**
   * 会话存活时间，单位：秒。
   */
  Age?: number
  /**
   * 最后一次执行命令后空闲的时间，单位：秒。
   */
  Idle?: number
  /**
   * 会话所属的 Proxy节点 ID。
   */
  ProxyId?: string
}

/**
 * DescribeDBAutonomyEvents请求参数结构体
 */
export interface DescribeDBAutonomyEventsRequest {
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 实列ID。
   */
  InstanceId: string
  /**
   * 开始时间。
   */
  StartTime: string
  /**
   * 结束时间。
   */
  EndTime: string
  /**
   * 分页参数，默认值为0。
   */
  Offset?: number
  /**
   * 分页参数，默认值为20。
   */
  Limit?: number
}

/**
 * 获取健康得分返回的详情。
 */
export interface HealthScoreInfo {
  /**
   * 异常详情。
   */
  IssueTypes?: Array<IssueTypeInfo>
  /**
   * 异常事件总数。
   */
  EventsTotalCount?: number
  /**
   * 健康得分。
   */
  HealthScore?: number
  /**
   * 健康等级, 如："HEALTH", "SUB_HEALTH", "RISK", "HIGH_RISK"。
其中：
HEALTH - 健康
SUB_HEALTH - 亚健康
RISK - 危险
HIGH_RISK - 高危
   */
  HealthLevel?: string
}

/**
 * 自治指标阈值
 */
export interface MetricThreshold {
  /**
   * 指标。
   */
  Metric?: string
  /**
   * 阈值。
   */
  Threshold?: number
  /**
   * 时间间隔。
   */
  Duration?: number
}

/**
 * DescribeAllUserGroup请求参数结构体
 */
export interface DescribeAllUserGroupRequest {
  /**
   * 服务产品类型，固定值：mysql。
   */
  Product: string
  /**
   * 联系组名称数组，支持模糊搜索。
   */
  Names?: Array<string>
}

/**
 * DescribeBlockingTrend返回参数结构体
 */
export interface DescribeBlockingTrendResponse {
  /**
   * <p>使用的粒度名称，取值：SECONDS / MINUTES / FIVE_MINUTES / TEN_MINUTES / FIFTEEN_MINUTES / THIRTY_MINUTES / HOUR。时间窗口 ≤ 1 分钟时自动采用 SECONDS（1 秒）粒度。</p>
   */
  Granularity?: string
  /**
   * <p>粒度对应的毫秒值（SECONDS=1000，MINUTES=60000，... HOUR=3600000）。</p>
   */
  GranularityMs?: number
  /**
   * <p>阻塞趋势时序点列表（按 ReportTime 升序，稠密时序：窗口内每个 bucket 都返回一个点，无数据 bucket 补零）。</p>
   */
  DataPoints?: Array<BlockingTrendPoint>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 标签过滤组。组内 TagPairs 之间为 OR 关系；不同 TagFilterGroup 之间为 AND 关系。
 */
export interface TagFilterGroup {
  /**
   * <p>过滤条件-标签组</p>
   */
  TagPairs?: Array<TagPair>
}

/**
 * Redis全量Key的聚合信息。
 */
export interface RedisGlobalKeyInfo {
  /**
   * 占用内存大小，单位Byte。
   */
  Capacity?: number
  /**
   * Key个数。
   */
  Count?: number
  /**
   * 剩余过期时间范围的结束时间，当小于0时，代表已过期时间，单位：小时。当RangeMin与RangeMax同时为空时，代表未设置过期时间。当RangeMax为空时，代表剩余过期时间大于等于RangeMin小时。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RangeMax?: number
  /**
   * 剩余过期时间范围的起始时间，当小于0时，代表已过期时间，单位：小时。当RangeMin与RangeMax同时为空时，代表未设置过期时间。当RangeMin为空时，代表已过期。
注意：此字段可能返回 null，表示取不到有效值。
   */
  RangeMin?: number
}

/**
 * DB 层审计日志单条明细。字段由 DruidCommonUtil#changeLogsTdsqlDB 和 BusinessCodeUtils 固定输出。LogType=All 时额外追加 FlowTime。
 */
export interface AuditDBLogItem {
  /**
   * <p>SQL 执行时间点（格式化字符串，yyyy-MM-dd HH:mm:ss）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: string
  /**
   * <p>集群 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClusterId?: string
  /**
   * <p>影响行数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AffectRows?: number
  /**
   * <p>扫描行数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckRows?: number
  /**
   * <p>CPU 耗时（微秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuTime?: number
  /**
   * <p>后端 Set Host（源字段 dbHost）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SetHost?: string
  /**
   * <p>SQL 执行所在的数据库名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DBName?: string
  /**
   * <p>SQL 执行返回的错误码，0 表示成功。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrCode?: string
  /**
   * <p>SQL 执行耗时（微秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecTime?: number
  /**
   * <p>客户端来源 IP。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * <p>Set 名称（源字段 instanceId）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SetName?: string
  /**
   * <p>IO 等待时间（微秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IoWaitTime?: number
  /**
   * <p>锁等待时间（微秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LockWaitTime?: number
  /**
   * <p>SQL 开始时间（纳秒级时间戳）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlStartTimeNs?: number
  /**
   * <p>查询 ID（用于关联查询）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryId?: string
  /**
   * <p>查询序号（同一事务内 SQL 的序列号）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryNo?: number
  /**
   * <p>返回行数（扫描结果集行数）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SentRows?: number
  /**
   * <p>执行的 SQL 语句原文。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Sql?: string
  /**
   * <p>SQL 模板 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTemplateId?: string
  /**
   * <p>SQL 类型（如 Select、Insert、Update、Delete 等）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlType?: string
  /**
   * <p>涉及的表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tables?: string
  /**
   * <p>线程 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ThreadId?: string
  /**
   * <p>SQL 开始时间（毫秒级时间戳）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlStartTime?: number
  /**
   * <p>事务存活时间（微秒）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrxLivingTime?: number
  /**
   * <p>执行 SQL 的数据库用户名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * <p>事务 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TrxId?: string
  /**
   * <p>内部 XID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InternalXId?: string
  /**
   * <p>业务码（由业务侧 SQL 注释中 i/o/p 等 KV 提取）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  BusinessCode?: string
  /**
   * <p>网关流转耗时（毫秒），仅 LogType=All 时由 Gateway 日志关联后返回；LogType=DB 时该字段不下发。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FlowTime?: number
}

/**
 * CreateMongoDBKillTask返回参数结构体
 */
export interface CreateMongoDBKillTaskResponse {
  /**
   * kill会话任务创建成功返回1
   */
  Status?: number
  /**
   * 异常信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ErrorMsg?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRedisCommandOverview请求参数结构体
 */
export interface DescribeRedisCommandOverviewRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 开始时间，如“2025-03-17T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。
   */
  StartTime: string
  /**
   * 结束时间，如“2025-03-17T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。
   */
  EndTime: string
  /**
   * 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * DescribeAllUserGroup返回参数结构体
 */
export interface DescribeAllUserGroupResponse {
  /**
   * 组总数。
   */
  TotalCount?: number
  /**
   * 组信息。
   */
  Groups?: Array<GroupItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAuditLogFile请求参数结构体
 */
export interface CreateAuditLogFileRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB for MariaDB。
   */
  Product: string
  /**
   * 与Product保持一致。如："dcdb" ,"mariadb"
   */
  NodeRequestType: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 开始时间，如“2025-03-17T00:00:00+00:00”。
   */
  StartTime: string
  /**
   * 结束时间，如“2025-03-17T01:00:00+00:00”。
   */
  EndTime: string
  /**
   * 过滤条件。可按设置的过滤条件过滤日志。
   */
  Filter?: AuditLogFilter
}

/**
 * DescribeUserSqlAdvice返回参数结构体
 */
export interface DescribeUserSqlAdviceResponse {
  /**
   * <p>SQL优化建议，可解析为JSON数组，无需优化时输出为空。</p>
   */
  Advices?: string
  /**
   * <p>SQL优化建议备注，可解析为String数组，无需优化时输出为空。</p>
   */
  Comments?: string
  /**
   * <p>SQL语句。</p>
   */
  SqlText?: string
  /**
   * <p>库名。</p>
   */
  Schema?: string
  /**
   * <p>相关表的DDL信息，可解析为JSON数组。</p>
   */
  Tables?: string
  /**
   * <p>SQL执行计划，可解析为JSON，无需优化时输出为空。</p>
   */
  SqlPlan?: string
  /**
   * <p>SQL优化后的成本节约详情，可解析为JSON，无需优化时输出为空。</p>
   */
  Cost?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBSpaceStatus返回参数结构体
 */
export interface DescribeDBSpaceStatusResponse {
  /**
   * <p>磁盘增长量(MB)。</p>
   */
  Growth?: number
  /**
   * <p>磁盘剩余(MB)。</p>
   */
  Remain?: number
  /**
   * <p>磁盘总量(MB)。</p>
   */
  Total?: number
  /**
   * <p>预计可用天数。</p>
   */
  AvailableDays?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 描述组信息。
 */
export interface GroupItem {
  /**
   * 组id。
   */
  Id?: number
  /**
   * 组名称。
   */
  Name?: string
  /**
   * 组成员数量。
   */
  MemberCount?: number
}

/**
 * CancelDBAutonomyEvent请求参数结构体
 */
export interface CancelDBAutonomyEventRequest {
  /**
   * 自治事件ID。
   */
  EventId: number
  /**
   * 实列ID。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * DescribeTopSpaceTableTimeSeries请求参数结构体
 */
export interface DescribeTopSpaceTableTimeSeriesRequest {
  /**
   * 实例 ID 。
   */
  InstanceId: string
  /**
   * 返回的Top表数量，最大值为100，默认为20。
   */
  Limit?: number
  /**
   * 筛选Top表所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize，默认为 PhysicalFileSize。
   */
  SortBy?: string
  /**
   * 开始日期，如“2021-01-01”，最早为当日的前第29天，默认为截止日期的前第6天。
   */
  StartDate?: string
  /**
   * 截止日期，如“2021-01-01”，最早为当日的前第29天，默认为当日。
   */
  EndDate?: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeDBAutonomyAction返回参数结构体
 */
export interface DescribeDBAutonomyActionResponse {
  /**
   * 自治任务ID。
   */
  ActionId?: number
  /**
   * 自治事件ID。
   */
  EventId?: number
  /**
   * 任务ID。
   */
  TaskId?: number
  /**
   * 类型：支持RedisAutoScaleUp
   */
  Type?: string
  /**
   * 自治任务触发时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  TriggerTime?: string
  /**
   * 自治任务创建时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  CreateTime?: string
  /**
   * 自治任务更新时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  UpdateTime?: string
  /**
   * 自治任务完成时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  FinishTime?: string
  /**
   * 剩余时间，单位：秒。
   */
  ExpireTime?: number
  /**
   * 触发原因。
   */
  Reason?: string
  /**
   * 自治任务状态：支持 RUNNING，FINISHED，TERMINATED，CANCELLED
其中：
RUNNING    - 运行中  
FINISHED   - 已完成  
TERMINATED - 已终止  
CANCELLED  - 已取消  

   */
  Status?: string
  /**
   * 任务相关的图表等信息。
   */
  Info?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBDiagReportTasks请求参数结构体
 */
export interface DescribeDBDiagReportTasksRequest {
  /**
   * <p>第一个任务的开始时间，用于范围查询，时间格式如：2019-09-10 12:13:14。</p>
   */
  StartTime?: string
  /**
   * <p>最后一个任务的开始时间，用于范围查询，时间格式如：2019-09-10 12:13:14。</p>
   */
  EndTime?: string
  /**
   * <p>实例ID数组，用于筛选指定实例的任务列表。。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceIds?: Array<string>
  /**
   * <p>任务的触发来源，支持的取值包括：&quot;DAILY_INSPECTION&quot; - 实例巡检；&quot;SCHEDULED&quot; - 计划任务；&quot;MANUAL&quot; - 手动触发。</p>
   */
  Sources?: Array<string>
  /**
   * <p>报告的健康等级，支持的取值包括：&quot;HEALTH&quot; - 健康；&quot;SUB_HEALTH&quot; - 亚健康；&quot;RISK&quot; - 危险；&quot;HIGH_RISK&quot; - 高危。</p>
   */
  HealthLevels?: string
  /**
   * <p>任务的状态，支持的取值包括：&quot;created&quot; - 新建；&quot;chosen&quot; - 待执行； &quot;running&quot; - 执行中；&quot;failed&quot; - 失败；&quot;finished&quot; - 已完成。</p>
   */
  TaskStatuses?: string
  /**
   * <p>偏移量，默认0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>服务产品类型，支持值：&quot;mysql&quot; - 云数据库 MySQL；&quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL，&quot;redis&quot; - 云数据库 Redis，默认为&quot;mysql&quot;。</p>
   */
  Product?: string
  /**
   * <p>根据任务所属实例的标签信息进行过滤</p>
   */
  TagFilters?: Array<TagFilterGroup>
}

/**
 * SQL Server 产品会话查询特有参数。列名与 PAAS ExecuteDBBrainQuery SqlNo=2 模板 Filter 白名单对齐（id/user/host/db/command/state/time/info）。
 */
export interface DescribeProcessListSqlServerParams {
  /**
   * <p>会话ID过滤条件。</p>
   */
  SessionId?: number
  /**
   * <p>主机名过滤条件，模糊匹配。</p>
   */
  HostName?: string
  /**
   * <p>登录名过滤条件。</p>
   */
  LoginName?: string
  /**
   * <p>数据库名过滤条件。</p>
   */
  DbName?: string
  /**
   * <p>会话状态过滤条件，如 running / sleeping / suspended。</p>
   */
  Status?: string
  /**
   * <p>命令类型过滤条件，支持 &quot;Not Sleep&quot; 表示非睡眠连接。</p>
   */
  Command?: string
  /**
   * <p>SQL 文本模糊过滤条件。</p>
   */
  SqlText?: string
  /**
   * <p>执行时长阈值（秒）过滤条件，仅返回执行时长不小于该值的会话。</p>
   */
  Time?: number
}

/**
 * 持有该锁资源的进程列表（死锁环的持有边）。
 */
export interface OwnerItem {
  /**
   * <p>锁模式。常见值：X（排他）/ U（更新）/ S（共享）/ IX / IU / RangeS-U / RangeX-X 等。</p>
   */
  Mode?: string
  /**
   * <p>该边对应进程的并行执行子线程 ID。</p>
   */
  ExecutionContextId?: number
  /**
   * <p>SQL Server 引擎内的进程指针，例如 process260256c7468。与 Resources.Owners/Waiters.ProcessId 拼接死锁环。partial 事件为 null。</p>
   */
  ProcessId?: string
  /**
   * <p>SQL Server 会话 ID。日志排查主键。</p>
   */
  SessionId?: number
}

/**
 * redis命令cost详情
 */
export interface RedisCostCmd {
  /**
   * 命令
   */
  Cmd?: string
  /**
   * 最大cost
   */
  MaxCost?: number
}

/**
 * DescribeTopSpaceSchemas请求参数结构体
 */
export interface DescribeTopSpaceSchemasRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 返回的Top库数量，最大值为100，默认为20。
   */
  Limit?: number
  /**
   * 筛选Top库所用的排序字段，可选字段包含DataLength、IndexLength、TotalLength、DataFree、FragRatio、TableRows、PhysicalFileSize（仅云数据库 MySQL实例支持），云数据库 MySQL实例默认为 PhysicalFileSize，其他产品实例默认为TotalLength。
其中：
DataLength       - 数据长度  
IndexLength      - 索引长度  
TotalLength      - 总长度  
DataFree         - 空闲空间  
FragRatio        - 碎片率  
TableRows        - 表行数  
PhysicalFileSize - 物理文件大小
   */
  SortBy?: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB  for MySQL，默认为"mysql"。
   */
  Product?: string
}

/**
 * ModifyAuditService返回参数结构体
 */
export interface ModifyAuditServiceResponse {
  /**
   * 审计配置修改结果，0-修改成功,非0-修改失败。
   */
  Success?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 表结构。
 */
export interface Table {
  /**
   * 库名。
   */
  TableSchema?: string
  /**
   * 表名。
   */
  TableName?: string
  /**
   * 库表的存储引擎。
   */
  Engine?: string
  /**
   * 行数。
   */
  TableRows?: number
  /**
   * 总使用空间（MB）。
   */
  TotalLength?: number
}

/**
 * DescribeMySqlProcessList请求参数结构体
 */
export interface DescribeMySqlProcessListRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。<strong>其中 dcdb(即TDSQL MySQL) 的查询入参InstanceId特殊，需要使用 ClusterId + &amp; + InstanceId 来组合代替， 如：<code>tdsqlshard-s1230&amp;shard-abcd</code></strong></p>
   */
  InstanceId: string
  /**
   * <p>线程的ID，用于筛选线程列表。</p>
   */
  ID?: number
  /**
   * <p>线程的操作账号名，用于筛选线程列表。</p>
   */
  User?: string
  /**
   * <p>线程的操作主机地址，用于筛选线程列表。</p>
   */
  Host?: string
  /**
   * <p>线程的操作数据库，用于筛选线程列表。</p>
   */
  DB?: string
  /**
   * <p>线程的操作状态。包含以下枚举值：Sending data​-线程正在处理查询结果， ​Sorting result​-线程正在对查询结果进行排序​，Creating tmp table​-线程正在创建临时表，Altering table​-线程正在执行表结构变更，Updating-线程执行更新中。</p>
   */
  State?: string
  /**
   * <p>线程的执行类型。包含以下枚举值：Sleep-线程处于空闲状态，Query-线程正在执行一个查询，Connect-从服务器连接到主服务器，Execute-线程正在执行预处理语句。</p>
   */
  Command?: string
  /**
   * <p>线程的操作时长最小值，单位秒，用于筛选操作时长大于该值的线程列表。</p>
   */
  Time?: number
  /**
   * <p>线程的操作语句，用于筛选线程列表。</p>
   */
  Info?: string
  /**
   * <p>返回数量，默认20。</p>
   */
  Limit?: number
  /**
   * <p>服务产品类型，支持值：&quot;mysql&quot; - 云数据库 MySQL；&quot;mariadb&quot;-mariadb;&quot;cynosdb&quot;-TDSQL-C for MySQL ;&quot;dcdb&quot;-TDSQL MySQL 默认为&quot;mysql&quot;。</p>
   */
  Product?: string
  /**
   * <p>会话统计的维度信息,可以多个维度。</p>
   */
  StatDimensions?: Array<StatDimension>
}

/**
 * DescribeSlowLogQueryTimeStats请求参数结构体
 */
export interface DescribeSlowLogQueryTimeStatsRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>开始时间，如“2019-09-10 12:13:14”，截止时间与开始时间的间隔小于7天。</p>
   */
  StartTime: string
  /**
   * <p>截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。</p>
   */
  EndTime: string
  /**
   * <p>&quot;mysql&quot; - 云数据库 MySQL， &quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL，&quot;redis&quot; - 云数据库 Redis，&quot;mongodb&quot; - 云数据库 MongoDB，&quot;sqlserver&quot; - 云数据库 SQL Server，默认为&quot;mysql&quot;。</p>
   */
  Product: string
  /**
   * <p>Proxy节点ID。</p>
   */
  InstanceProxyId?: string
  /**
   * <p>实例节点ID。</p>
   */
  InstanceNodeId?: string
  /**
   * <p>查询类型，目前支持值：mongod，mongos。<br>其中：<br>mongod - MongoDB的数据存储节点<br>mongos - MongoDB的路由节点</p>
   */
  Type?: string
}

/**
 * 健康报告任务详情。
 */
export interface HealthReportTask {
  /**
   * <p>异步任务请求 ID。</p>
   */
  AsyncRequestId?: number
  /**
   * <p>任务的触发来源，支持的取值包括：&quot;DAILY_INSPECTION&quot; - 实例巡检；&quot;SCHEDULED&quot; - 定时生成；&quot;MANUAL&quot; - 手动触发。</p>
   */
  Source?: string
  /**
   * <p>任务完成进度，单位%。</p>
   */
  Progress?: number
  /**
   * <p>任务创建时间，如“2025-09-30 12:13:14”。</p>
   */
  CreateTime?: string
  /**
   * <p>任务开始执行时间，如“2025-09-30 13:13:14”。</p>
   */
  StartTime?: string
  /**
   * <p>任务完成执行时间，如“2025-09-30 14:13:14”。</p>
   */
  EndTime?: string
  /**
   * <p>任务所属实例的基础信息。</p>
   */
  InstanceInfo?: InstanceBasicInfo
  /**
   * <p>健康报告中的健康信息。</p>
   */
  HealthStatus?: HealthStatus
  /**
   * <p>任务所属实例的标签信息</p>
   */
  Tags?: Array<TagInfo>
}

/**
 * DescribeSlowLogs请求参数结构体
 */
export interface DescribeSlowLogsRequest {
  /**
   * <p>服务产品类型，支持值包括： &quot;mysql&quot; - 云数据库 MySQL， &quot;cynosdb&quot; - 云数据库 CynosDB for MySQL，&quot;tdstore&quot; - 云数据库TDSQL Boundless，&quot;sqlserver&quot; - 云数据库 SQL Server， 默认为&quot;mysql&quot;。</p>
   */
  Product: string
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>sql 模板的 md5 值，可通过 <a href="https://cloud.tencent.com/document/product/1130/57784">DescribeSlowLogTopSqls</a> 接口获取。</p>
   */
  Md5: string
  /**
   * <p>开始时间，如“2019-09-10 12:13:14”。</p>
   */
  StartTime: string
  /**
   * <p>截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。</p>
   */
  EndTime: string
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset: number
  /**
   * <p>查询数目，默认为20，最大为100。</p>
   */
  Limit: number
  /**
   * <p>数据库列表</p>
   */
  DB?: Array<string>
  /**
   * <p>关键字</p>
   */
  Key?: Array<string>
  /**
   * <p>用户</p>
   */
  User?: Array<string>
  /**
   * <p>IP 来源</p>
   */
  Ip?: Array<string>
  /**
   * <p>耗时区间,耗时区间的左右边界分别对应数组的第0个元素和第一个元素</p>
   */
  Time?: Array<number | bigint>
}

/**
 * 诊断扣分项。
 */
export interface ScoreItem {
  /**
   * 异常诊断项名称。
   */
  DiagItem: string
  /**
   * 诊断项分类，取值包括：可用性、可维护性、性能及可靠性。
   */
  IssueType: string
  /**
   * 健康等级，取值包括：信息、提示、告警、严重、致命。
   */
  TopSeverity: string
  /**
   * 该异常诊断项出现次数。
   */
  Count: number
  /**
   * 扣分分数。
   */
  ScoreLost: number
}

/**
 * UpdateDatabaseAutonomyStatus请求参数结构体
 */
export interface UpdateDatabaseAutonomyStatusRequest {
  /**
   * <p>实例 ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型。取值：mongodb（云数据库 MongoDB）。</p>
   */
  Product: string
  /**
   * <p>自治功能类型。取值：AutoIndexAdvice（索引推荐）。</p>
   */
  Type: string
  /**
   * <p>开关状态。取值：0（关闭）、1（开启）。</p>
   */
  Status: number
}

/**
 * 实例SQL限流任务。
 */
export interface SQLFilter {
  /**
   * 任务ID。
   */
  Id?: number
  /**
   * 任务状态，取值包括RUNNING - 运行中, FINISHED - 已完成, TERMINATED - 已终止。
   */
  Status?: string
  /**
   * SQL类型，取值包括SELECT, UPDATE, DELETE, INSERT, REPLACE。
   */
  SqlType?: string
  /**
   * 筛选SQL的关键词，多个关键词用英文逗号拼接。
   */
  OriginKeys?: string
  /**
   * 筛选SQL的规则。
   */
  OriginRule?: string
  /**
   * 已拒绝SQL数目。
   */
  RejectedSqlCount?: number
  /**
   * 当前并发数。
   */
  CurrentConcurrency?: number
  /**
   * 最大并发数。
   */
  MaxConcurrency?: number
  /**
   * 任务创建时间。
   */
  CreateTime?: string
  /**
   * 当前时间。
   */
  CurrentTime?: string
  /**
   * 限流过期时间。
   */
  ExpireTime?: string
}

/**
 * TaskInfo
 */
export interface TableSpaceDataRefreshTasksTaskInfo {
  /**
   * <p>AsyncRequestId（字段详细说明待补充）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AsyncRequestId?: number
  /**
   * <p>InstanceId（字段详细说明待补充）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * <p>TaskStatus（字段详细说明待补充）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TaskStatus?: string
  /**
   * <p>底层 task_item 状态，仅 mysql TableSpace 会基于该字段做 TaskStatus 兜底。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  InternalTaskStatus?: string
  /**
   * <p>Progress（字段详细说明待补充）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Progress?: number
  /**
   * <p>格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CreateTime?: string
  /**
   * <p>格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>格式：yyyy-MM-dd HH:mm:ss。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>Item（字段详细说明待补充）</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Item?: string
}

/**
 * Redis大Key分析任务详情。
 */
export interface RedisBigKeyTask {
  /**
   * 异步任务请求 ID。
   */
  AsyncRequestId?: number
  /**
   * 任务创建时间。
   */
  CreateTime?: string
  /**
   * 任务开始时间。
   */
  StartTime?: string
  /**
   * 任务结束时间。
   */
  EndTime?: string
  /**
   * 任务状态。
   */
  TaskStatus?: string
  /**
   * 任务执行进度。
   */
  Progress?: number
  /**
   * 任务包含的分片节点序号列表。
   */
  ShardIds?: Array<number | bigint>
}

/**
 * 自治用户配置详情
 */
export interface AutonomyUserProfileInfo {
  /**
   * 是否开启自治。枚举值：true，false。
其中：
true - 开启
false - 关闭
   */
  Enabled?: boolean
  /**
   * 用户Uin。
   */
  Uin?: string
  /**
   * 内存上限。
   */
  MemoryUpperLimit?: number
  /**
   * 指标阈值规则。
   */
  ThresholdRule?: MetricThreshold
  /**
   * 自治功能类型。
   */
  EnabledItems?: Array<string>
}

/**
 * 阻塞趋势时序点，表示某个粒度 bucket 的阻塞聚合统计。
 */
export interface BlockingTrendPoint {
  /**
   * <p>该 bucket 的实际聚合区间左端（含），格式：yyyy-MM-dd HH:mm:ss。聚合区间为前闭后开 [StartTime, EndTime)。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: string
  /**
   * <p>该 bucket 的实际聚合区间右端（不含），格式：yyyy-MM-dd HH:mm:ss。即 StartTime + GranularityMs。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EndTime?: string
  /**
   * <p>该 bucket 内的阻塞 report 行数（底层 blocked_process_report 事件数），无数据 bucket 返回 0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LockCount?: number
  /**
   * <p>该 bucket 内观测到的不同 monitorLoop 数量（lock monitor 扫描快照数），无数据 bucket 返回 0。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MonitorLoopCount?: number
}

/**
 * 实例健康详情。
 */
export interface HealthStatus {
  /**
   * 健康分数，满分100。
   */
  HealthScore?: number
  /**
   * 健康等级，取值包括："HEALTH" - 健康；"SUB_HEALTH" - 亚健康；"RISK"- 危险；"HIGH_RISK" - 高危。
   */
  HealthLevel?: string
  /**
   * 总扣分分数。
   */
  ScoreLost?: number
  /**
   * 扣分详情。
   */
  ScoreDetails?: Array<ScoreDetail>
  /**
   * 健康等级版本，默认为"V1"
   */
  HealthLevelVersion?: string
}

/**
 * CreateSchedulerMailProfile请求参数结构体
 */
export interface CreateSchedulerMailProfileRequest {
  /**
   * 取值范围1-7，分别代表周一至周日。
   */
  WeekConfiguration: Array<number | bigint>
  /**
   * 邮件配置内容。
   */
  ProfileInfo: ProfileInfo
  /**
   * 配置名称，需要保持唯一性，定期生成邮件配置命名格式："scheduler_" + {instanceId}，如"scheduler_cdb-test"。
   */
  ProfileName: string
  /**
   * 配置订阅的实例ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  BindInstanceId: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"redis" - 云数据库 Redis，"mongodb" - 云数据库 MongoDB，"mariadb" - 云数据库 MariaDB，"dcdb" - 云数据库 TDSQL MySQL，默认为"mysql"。
   */
  Product: string
}

/**
 * Redis 产品的会话列表结果。Proxy 模式返回 Processes + ProxyCount；直连模式返回 Processes + NodeCount。
 */
export interface RedisProcessResult {
  /**
   * <p>实时会话详情列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Processes?: Array<RedisProcessItem>
  /**
   * <p>该实例的 Proxy 节点数量，可用于分页查询（仅在 proxy 模式下返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyCount?: number
  /**
   * <p>该实例的 Node 节点数量，可用于分页查询（仅在直连模式下返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeCount?: number
}

/**
 * DescribeRedisProcessList请求参数结构体
 */
export interface DescribeRedisProcessListRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 查询的Proxy节点数量上限，默认值为20，最大值为50。
   */
  Limit?: number
  /**
   * Proxy节点的偏移量，默认值为0。
   */
  Offset?: number
}

/**
 * 审计日志文件
 */
export interface AuditLogFile {
  /**
   * 审计日志文件生成异步任务ID。
   */
  AsyncRequestId?: number
  /**
   * 审计日志文件名称。
   */
  FileName?: string
  /**
   * 审计日志文件创建时间。格式为 : "2019-03-20 17:09:13"。
   */
  CreateTime?: string
  /**
   * 文件状态值。可能返回的值为：
"creating" - 生成中;
"failed" - 创建失败;
"success" - 已生成;
   */
  Status?: string
  /**
   * 文件大小，单位为 KB。
   */
  FileSize?: number
  /**
   * 审计日志下载地址。
   */
  DownloadUrl?: string
  /**
   * 错误信息。
   */
  ErrMsg?: string
  /**
   * 文件生成进度。（单位：%）
   */
  Progress?: number
  /**
   * 文件生成成功时间。格式: "yyyy-MM-dd HH:mm:ss"
   */
  FinishTime?: string
}

/**
 * 健康得分趋势
 */
export interface HealthScoreTimeSeriesData {
  /**
   * 平均得分
   */
  Avg?: number
  /**
   * 健康状态
1-health
2-warning
3-critical
   */
  HealthStatus?: number
  /**
   * 指标名称
   */
  Metric?: string
  /**
   * 得分序列
   */
  Series?: Array<number | bigint>
  /**
   * 时间序列，单位：毫秒数
   */
  Timestamp?: Array<number | bigint>
  /**
   * 单位
   */
  Unit?: string
}

/**
 * DescribeTopSpaceSchemasV2返回参数结构体
 */
export interface DescribeTopSpaceSchemasV2Response {
  /**
   * <p>MySQL/PG/TDSQL 系列产品库级空间对象列表。当产品为 mysql/cynosdb/tdsql/dcdb/mariadb/postgres 时返回。库级返回项中不包含 TableName/Engine 字段。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MysqlObjects?: Array<MysqlSpaceObjectItem>
  /**
   * <p>PostgreSQL 产品库级空间对象列表。当产品为 postgres 时返回。字段语义与 MySQL 不同：使用 RelationSize / TableSize / IndexSize / TotalRelationSize / TableBloat 等 PG 特有指标。库级返回项中不包含 TableSchema/TableName 字段。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgresObjects?: Array<PostgresSpaceObjectItem>
  /**
   * <p>MongoDB 产品库级空间对象列表。当产品为 mongodb 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongodbObjects?: Array<MongoDBSchemaSpaceItem>
  /**
   * <p>SQL Server 产品库级空间对象列表。当产品为 sqlserver 时返回。字段结构与 MysqlSpaceObjectItem 同构，库级查询额外返回 LogLength（日志空间，MB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlServerObjects?: Array<SqlServerSpaceObjectItem>
  /**
   * <p>数据采集时间戳（秒）。</p>
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * UpdateAgentSwitch请求参数结构体
 */
export interface UpdateAgentSwitchRequest {
  /**
   * Agent标识。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  AgentId: string
  /**
   * 停止或重连Agent，支持值包括："on" - 重连Agent， "off" - 停止Agent。
   */
  Switch: string
  /**
   * 服务产品类型，仅支持 "dbbrain-mysql" - 自建MySQL。
   */
  Product: string
}

/**
 * 审计日志查询过滤条件集合。所有字段均可选。注意：MultiSql 、 ExcludeMultiSql 以 JSON 字符串承载二维数组（云 API 平台不支持二维数组），示例：[[a,b]] 表示 (a OR b)。
 */
export interface AuditLogQueryFilter {
  /**
   * <p>SQL 类型列表，取值如 SELECT、INSERT、UPDATE、DELETE 等。</p>
   */
  SqlType?: Array<string>
  /**
   * <p>执行耗时范围（毫秒），长度为 2 的数组：[最小值, 最大值]。</p>
   */
  ExecTime?: Array<number | bigint>
  /**
   * <p>IO 等待耗时范围（毫秒），长度为 2 的数组。</p>
   */
  IoWaitTime?: Array<number | bigint>
  /**
   * <p>CPU 耗时范围（毫秒），长度为 2 的数组。</p>
   */
  CpuTime?: Array<number | bigint>
  /**
   * <p>锁等待耗时范围（毫秒），长度为 2 的数组。</p>
   */
  LockWaitTime?: Array<number | bigint>
  /**
   * <p>SQL 执行错误码，例如 0 表示成功。</p>
   */
  ErrCode?: string
  /**
   * <p>错误信息。</p>
   */
  ErrInfo?: string
  /**
   * <p>数据库名列表。</p>
   */
  DBName?: Array<string>
  /**
   * <p>用户名列表。</p>
   */
  User?: Array<string>
  /**
   * <p>来源 IP 列表。</p>
   */
  Host?: Array<string>
  /**
   * <p>线程 ID 列表。</p>
   */
  ThreadId?: Array<string>
  /**
   * <p>代理节点 Host 列表。</p>
   */
  ProxyHostList?: Array<string>
  /**
   * <p>后端 Set Host 列表。</p>
   */
  SetHostList?: Array<string>
  /**
   * <p>后端 Set ID 列表。</p>
   */
  SetIdList?: Array<string>
  /**
   * <p>多 SQL 关键词条件，JSON 字符串，内部为二维数组：第一级为 AND，第二级为 OR。注意云 API 平台不支持二维数组，此处用字符串承载，服务端自动解析。</p>
   */
  MultiSql?: string
  /**
   * <p>排除的多 SQL 关键词条件，JSON 字符串，结构同 MultiSql。</p>
   */
  ExcludeMultiSql?: string
  /**
   * <p>SQL 模板 ID。</p>
   */
  SqlTemplateId?: string
  /**
   * <p>SQL 开始时间，示例：2026-10-10 11:05:06.002211</p><p>参数格式：YYYY-MM-DD hh:mm:ss.SSSSSS</p>
   */
  SqlStartTime?: string
  /**
   * <p>查询 ID，关联查询时使用（LogType=All 时必填）。</p>
   */
  QueryId?: string
}

/**
 * mongodb会话详情
 */
export interface MongoDBProcessItem {
  /**
   * 是否内部IP
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsInternalIp?: boolean
  /**
   * 语句类型
注意：此字段可能返回 null，表示取不到有效值。
   */
  Type?: string
  /**
   * 语句详情
注意：此字段可能返回 null，表示取不到有效值。
   */
  Command?: string
  /**
   * 节点ID
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceNodeId?: string
  /**
   * 客户端ip
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * 运行时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time?: number
  /**
   * 会话ID

注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: number
  /**
   * 分片名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ShardName?: string
  /**
   * 用户
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * 数据库
注意：此字段可能返回 null，表示取不到有效值。
   */
  DB?: string
}

/**
 * CreateDBDiagReportUrls返回参数结构体
 */
export interface CreateDBDiagReportUrlsResponse {
  /**
   * <p>URL条目总数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalCount?: number
  /**
   * <p>报告URL信息列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Items?: Array<DiagReportUrlItem>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDBAutonomyAction请求参数结构体
 */
export interface DescribeDBAutonomyActionRequest {
  /**
   * 自治任务ID。可通过 [DescribeDBAutonomyActions](https://cloud.tencent.com/document/product/1130/116974) 接口获取。
   */
  ActionId: number
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * DescribeDBDiagHistory请求参数结构体
 */
export interface DescribeDBDiagHistoryRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。

查询TDSQL MySQL分布式实例:Instanceld：填写集群ID&Shard实例ID，如：dcdbt-157xxxk&shard-qxxxx
   */
  InstanceId: string
  /**
   * 开始时间，如“2019-09-10 12:13:14”。结束时间与开始时间的间隔最大可为2天。
   */
  StartTime: string
  /**
   * 结束时间，如“2019-09-11 12:13:14”，结束时间与开始时间的间隔最大可为2天。
   */
  EndTime: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"mariadb"-mariadb;"cynosdb"-TDSQL-C for MySQL ;"dcdb"-TDSQL MySQL ;"redis" - 云数据库 Redis，默认为"mysql"。
   */
  Product?: string
}

/**
 * PostgreSQL 会话列表数据结构：{"Names":[...], "Data":[{...}, ...]}。
 */
export interface PostgresProcessList {
  /**
   * <p>列名字段。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Names?: Array<string>
  /**
   * <p>接口返回数据详情。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<PostgresProcessItem>
}

/**
 * CreateKillTask返回参数结构体
 */
export interface CreateKillTaskResponse {
  /**
   * kill会话任务创建成功返回1
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDBDiagReportTask返回参数结构体
 */
export interface CreateDBDiagReportTaskResponse {
  /**
   * <p>异步任务的请求 ID，可使用此 ID 查询异步任务的执行结果。</p>
   */
  AsyncRequestId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * OpenAuditService请求参数结构体
 */
export interface OpenAuditServiceRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB。
   */
  Product: string
  /**
   * 与Product保持一致。如："dcdb" ,"mariadb"。
   */
  NodeRequestType: string
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 日志保存总时长，只能是7,30,90,180,365,1095,1825。
   */
  LogExpireDay: number
  /**
   * 高频日志保存时长，只能是7,30,90,180,365,1095,1825。
   */
  HotLogExpireDay: number
}

/**
 * redis命令延迟趋势
 */
export interface CmdPerfInfo {
  /**
   * redis命令
   */
  Command?: string
  /**
   * 监控数据
   */
  SeriesData?: MonitorMetricSeriesData
}

/**
 * DescribeIndexRecommendInfo请求参数结构体
 */
export interface DescribeIndexRecommendInfoRequest {
  /**
   * 服务产品类型，支持值包括："mongodb" - 云数据库 。
   */
  Product: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
}

/**
 * UpdateDatabaseAutonomyStatus返回参数结构体
 */
export interface UpdateDatabaseAutonomyStatusResponse {
  /**
   * <p>操作结果状态。取值：1（操作成功）。</p>
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 单位时间间隔内的监控指标数据（浮点型）
 */
export interface MonitorFloatMetricSeriesData {
  /**
   * 监控指标。
   */
  Series?: Array<MonitorFloatMetric>
  /**
   * 监控指标对应的时间戳。
   */
  Timestamp?: Array<number | bigint>
}

/**
 * DescribeSlowLogUserHostStats返回参数结构体
 */
export interface DescribeSlowLogUserHostStatsResponse {
  /**
   * <p>来源地址数目。</p>
   */
  TotalCount?: number
  /**
   * <p>各来源地址的慢日志占比详情列表。</p>
   */
  Items?: Array<SlowLogHost>
  /**
   * <p>各来源用户名的慢日志占比详情列表。</p>
   */
  UserNameItems?: Array<SlowLogUser>
  /**
   * <p>来源用户数目。</p>
   */
  UserTotalCount?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostgreSQL 产品会话查询特有参数。
 */
export interface DescribeProcessListPostgresParams {
  /**
   * <p>会话状态过滤条件。</p>
   */
  State?: string
  /**
   * <p>进程ID过滤条件。</p>
   */
  Pid?: number
  /**
   * <p>主机地址过滤条件。</p>
   */
  Host?: string
  /**
   * <p>数据库名过滤条件。</p>
   */
  DbName?: string
  /**
   * <p>用户名过滤条件。</p>
   */
  UserName?: string
  /**
   * <p>SQL信息过滤条件。</p>
   */
  Info?: string
  /**
   * <p>应用名过滤条件。</p>
   */
  AppName?: string
  /**
   * <p>语句开始时间过滤条件。</p>
   */
  StatementStart?: string
}

/**
 * 实例列表查询条件
 */
export interface AuditInstanceFilter {
  /**
   * 搜索条件名称
   */
  Name: string
  /**
   * 要搜索的条件的值
   */
  Values: Array<string>
}

/**
 * DescribeMailProfile请求参数结构体
 */
export interface DescribeMailProfileRequest {
  /**
   * 配置类型，支持值包括："dbScan_mail_configuration" - 数据库巡检邮件配置，"scheduler_mail_configuration" - 定期生成邮件配置。
   */
  ProfileType: string
  /**
   * 服务产品类型，支持值包括： "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 TDSQL-C for MySQL，默认为"mysql"。
   */
  Product: string
  /**
   * 分页偏移量。
   */
  Offset: number
  /**
   * 分页单位，最大支持50。
   */
  Limit: number
  /**
   * 根据邮件配置名称查询，定期发送的邮件配置名称遵循："scheduler_"+{instanceId}的规则。
   */
  ProfileName?: string
}

/**
 * 标签键值对过滤条件。
 */
export interface TagPair {
  /**
   * <p>过滤条件-标签key</p>
   */
  TagKey?: string
  /**
   * <p>过滤条件标签-value</p>
   */
  TagValue?: Array<string>
}

/**
 * 审计日志TopSql
 */
export interface TopSqlTpl {
  /**
   * <p>执行次数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExecTimes?: number
  /**
   * <p>SQL模板Id，数据类型Long。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTemplateId?: string
  /**
   * <p>最小影响行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AffectRowsMin?: number
  /**
   * <p>sql模板</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTemplate?: string
  /**
   * <p>表名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>最大影响行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AffectRowsMax?: number
  /**
   * <p>sql类型</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlType?: string
  /**
   * <p>影响行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  AffectRows?: number
  /**
   * <p>DB名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DB?: string
  /**
   * <p>最小锁等待时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LockWaitTimeMin?: number
  /**
   * <p>cpu时间</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuTime?: number
  /**
   * <p>最大io等待时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IoWaitTimeMax?: number
  /**
   * <p>最大锁等待时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LockWaitTimeMax?: number
  /**
   * <p>最小检查行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckRowsMin?: number
  /**
   * <p>检查行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckRows?: number
  /**
   * <p>最大cpu时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuTimeMax?: number
  /**
   * <p>最小io等待时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IoWaitTimeMin?: number
  /**
   * <p>最大执行时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatencyMax?: number
  /**
   * <p>io等待时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IoWaitTime?: number
  /**
   * <p>最大检查行数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CheckRowsMax?: number
  /**
   * <p>最小cpu时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CpuTimeMin?: number
  /**
   * <p>sql详情</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlText?: string
  /**
   * <p>锁等待时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LockWaitTime?: number
  /**
   * <p>最小执行时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LatencyMin?: number
  /**
   * <p>执行时间，单位秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Latency?: number
  /**
   * <p>queryTime 占比，单位%</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  QueryTimeRatio?: string
  /**
   * <p>平均扫描行数</p>
   */
  CheckRowsAvg?: number
  /**
   * <p>平均cpu时间</p>
   */
  CpuTimeAvg?: number
  /**
   * <p>平均io等待时间</p>
   */
  IoWaitTimeAvg?: number
  /**
   * <p>平均执行时间</p>
   */
  LatencyAvg?: number
  /**
   * <p>平均锁等待时长</p>
   */
  LockWaitTimeAvg?: number
  /**
   * <p>发送行数</p>
   */
  SentRows?: number
  /**
   * <p>平均发送行数</p>
   */
  SentRowsAvg?: number
  /**
   * <p>平均影响行数</p>
   */
  AffectRowsAvg?: number
}

/**
 * UpdateAgentSwitch返回参数结构体
 */
export interface UpdateAgentSwitchResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 扣分详情。
 */
export interface ScoreDetail {
  /**
   * 扣分项分类，取值包括：可用性、可维护性、性能及可靠性。
   */
  IssueType?: string
  /**
   * 扣分总分。
   */
  ScoreLost?: number
  /**
   * 扣分总分上限。
   */
  ScoreLostMax?: number
  /**
   * 扣分项列表。
   */
  Items?: Array<ScoreItem>
}

/**
 * DescribeDBAuditLogTopSqls请求参数结构体
 */
export interface DescribeDBAuditLogTopSqlsRequest {
  /**
   * <p>开始时间，如“2019-09-10 12:13:14”。</p>
   */
  StartTime: string
  /**
   * <p>截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。</p>
   */
  EndTime: string
  /**
   * <p>服务产品类型，支持值包括： &quot;mysql&quot; - 云数据库 MySQL， &quot;cynosdb&quot; - 云数据库 CynosDB  for MySQL，默认为&quot;mysql&quot;。</p>
   */
  Product: string
  /**
   * <p>实例 ID 。</p>
   */
  InstanceId: string
  /**
   * <p>排序键，目前支持 QueryTime,ExecTimes,RowsSent,LockTime以及RowsExamined 等排序键，默认为QueryTime。</p>
   */
  OrderBy?: string
  /**
   * <p>排序方式，支持ASC（升序）以及DESC（降序），默认为DESC。</p>
   */
  OrderByDirection?: string
  /**
   * <p>返回数量，默认为20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset?: number
  /**
   * <p>表名</p>
   */
  TableName?: string
  /**
   * <p>Hosts名</p>
   */
  Hosts?: Array<string>
  /**
   * <p>sql codes</p>
   */
  SqlCodes?: Array<string>
  /**
   * <p>sql语句</p>
   */
  SqlSample?: string
  /**
   * <p>用户名列表</p>
   */
  Users?: Array<string>
}

/**
 * 接收组信息
 */
export interface ReceiveInfo {
  /**
   * 接收组
   */
  ReceiveGroup?: Array<number | bigint>
  /**
   * 最后接收时间，格式: "HH:mm:ss"
   */
  EndReceiveTime?: string
  /**
   * 接收名
   */
  ReceiveName?: string
  /**
   * 推送渠道
   */
  SendChannel?: Array<number | bigint>
  /**
   * 开始时间，格式: "HH:mm:ss"
   */
  StartReceiveTime?: string
  /**
   * 接收用户列表
   */
  ReceiveUin?: Array<ReceiveUin>
}

/**
 * DescribeSqlTemplate返回参数结构体
 */
export interface DescribeSqlTemplateResponse {
  /**
   * 数据库名。
   */
  Schema?: string
  /**
   * SQL语句。
   */
  SqlText?: string
  /**
   * SQL类型。
   */
  SqlType?: string
  /**
   * SQL模板内容。
   */
  SqlTemplate?: string
  /**
   * SQL模板ID。
   */
  SqlId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTopSpaceTableTimeSeries返回参数结构体
 */
export interface DescribeTopSpaceTableTimeSeriesResponse {
  /**
   * 返回的Top表空间统计信息的时序数据列表。
   */
  TopSpaceTableTimeSeries?: Array<TableSpaceTimeSeries>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Redis实例内存配置参数
 */
export interface RedisInstanceConf {
  /**
   * 副本数量
   */
  ReplicasNum?: string
  /**
   * 分片数量
   */
  ShardNum?: string
  /**
   * 分片内存大小，单位MB
   */
  ShardSize?: string
}

/**
 * DescribeDiagDBInstances请求参数结构体
 */
export interface DescribeDiagDBInstancesRequest {
  /**
   * 是否是DBbrain支持的实例，固定传 true。
   */
  IsSupported: boolean
  /**
   * 服务产品类型，支持值包括："mysql" - 云数据库 MySQL，"cynosdb" - 云数据库 TDSQL-C for MySQL，"dbbrain-mysql" - 自建 MySQL，"redis" - 云数据库 Redis，默认为"mysql"。
   */
  Product: string
  /**
   * 分页参数，偏移量。
   */
  Offset: number
  /**
   * 分页参数，分页值，最大值为100。
   */
  Limit: number
  /**
   * 根据实例名称条件查询。
   */
  InstanceNames?: Array<string>
  /**
   * 根据实例ID条件查询。
   */
  InstanceIds?: Array<string>
  /**
   * 根据地域条件查询。
   */
  Regions?: Array<string>
}

/**
 * 会话统计信息（按指定维度聚合，维度值由 Dimension 字段标识，如 SqlTag）。
 */
export interface ProcessStatisticInfo {
  /**
   * <p>统计分析的维度，如 SqlTag。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Dimension?: string
  /**
   * <p>统计分析的维度下的统计数据详情。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: Array<StatisticDataInfo>
}

/**
 * DescribeDBAuditLogs请求参数结构体
 */
export interface DescribeDBAuditLogsRequest {
  /**
   * <p>服务产品类型。当前  云 API 仅支持：dcdb、mariadb（cdb、cynosdb 已切至中台）。</p>
   */
  Product: string
  /**
   * <p>开始时间，格式 yyyy-MM-dd HH:mm:ss。</p>
   */
  StartTime: string
  /**
   * <p>结束时间，格式 yyyy-MM-dd HH:mm:ss。</p>
   */
  EndTime: string
  /**
   * <p>实例 ID，必填。dcdb、mariadb 场景以实例维度查询审计日志。</p>
   */
  InstanceId?: string
  /**
   * <p>日志类型：Proxy 代理日志，DB 数据库日志，All 全部。</p>
   */
  LogType?: string
  /**
   * <p>排序字段，默认 Timestamp。</p>
   */
  SortBy?: string
  /**
   * <p>排序方式：ASC 升序，DESC 降序。默认 DESC。</p>
   */
  OrderBy?: string
  /**
   * <p>偏移量，默认 0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认 20，最大 100。</p>
   */
  Limit?: number
  /**
   * <p>SQL 开始时间（毫秒级时间戳），根据 QueryId 关联查询时使用。</p>
   */
  SqlStartTime?: number
  /**
   * <p>审计日志查询过滤条件集合。</p>
   */
  Filter?: AuditLogQueryFilter
  /**
   * <p>集群 ID，dcdb 产品以集群维度查询审计日志</p>
   */
  ClusterId?: string
}

/**
 * Redis 单个会话详情。ProxyId 与 NodeId 二选一：proxy 模式下返回 ProxyId，直连模式下返回 NodeId。
 */
export interface RedisProcessItem {
  /**
   * <p>会话 ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Id?: number
  /**
   * <p>访问来源，IP 地址和端口号。格式：IP:Port。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Address?: string
  /**
   * <p>文件描述符。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FileDescriptor?: number
  /**
   * <p>会话名称，使用 CLIENT SETNAME 命令设置。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Name?: string
  /**
   * <p>最后一次执行的命令。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  LastCommand?: string
  /**
   * <p>会话存活时间，单位：秒。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Age?: number
  /**
   * <p>最后一次执行命令后空闲的时间，单位：秒。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Idle?: number
  /**
   * <p>会话所属的 Proxy 节点 ID（仅在 proxy 模式下返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProxyId?: string
  /**
   * <p>会话所属的 Node 节点 ID（仅在直连模式下返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeId?: string
}

/**
 * PostgreSQL 产品的会话列表结果。
 */
export interface PostgresProcessResult {
  /**
   * <p>会话列表数据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessList?: PostgresProcessList
  /**
   * <p>会话统计信息（仅在请求中 Statistics=true 时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessStatistics?: ProcessStatistics
}

/**
 * 用户配置的信息
 */
export interface ProfileInfo {
  /**
   * 语言类型, 包含“zh”-中文，“en”-英文。
   */
  Language: string
  /**
   * 邮件模板的内容。
   */
  MailConfiguration: MailConfiguration
}

/**
 * 分段耗时 SQL 分布
 */
export interface SqlCostDistribution {
  /**
   * sql条数。
   */
  Count?: number
  /**
   * 分段耗时下边界，单位是秒。
   */
  From?: number
  /**
   * 分段耗时上边界，单位是秒。
   */
  To?: number
  /**
   * 耗时占比。单位（%）
   */
  Ratio?: number
}

/**
 * AddUserContact请求参数结构体
 */
export interface AddUserContactRequest {
  /**
   * 联系人姓名，由中英文、数字、空格、!@#$%^&*()_+-=（）组成，不能以下划线开头，长度在20以内。
   */
  Name: string
  /**
   * 邮箱地址，支持大小写字母、数字、下划线、连字符及@字符， 只能以数字或字母开头，邮箱地址不可重复。
   */
  ContactInfo: string
  /**
   * 服务产品类型，固定值："mysql"。
   */
  Product: string
}

/**
 * 实例基础信息。
 */
export interface InstanceBasicInfo {
  /**
   * 实例ID。
   */
  InstanceId?: string
  /**
   * 实例名称。
   */
  InstanceName?: string
  /**
   * 实例内网IP。
   */
  Vip?: string
  /**
   * 实例内网Port。
   */
  Vport?: number
  /**
   * 实例产品。
   */
  Product?: string
  /**
   * 实例引擎版本。
   */
  EngineVersion?: string
  /**
   * CPU数量，对于Redis为0。
   */
  Cpu?: number
  /**
   * 实例部署模式。MySQL 实例类型取值包括"STANDARD"-标准类型,"CUSTOM"-普通类型, "EXCLUSIVE"-独占类型, "CUSTOMER_AGENT"-用户代理类型, "CUSTOMER_DIRECT"-用户直连类型,
"CLOUD_NATIVE_CLUSTER_EXCLUSIVE"-云原生独占集群, "CLOUD_NATIVE_CLUSTER"-云原生集群。
   */
  DeployMode?: string
  /**
   * 实例内存配置。
   */
  InstanceConf?: RedisInstanceConf
  /**
   * DBbrain是否支持该实例。
   */
  IsSupported?: boolean
  /**
   * 实例内存，单位MB。
   */
  Memory?: number
  /**
   * 实例地域。
   */
  Region?: string
  /**
   * 实例子网统一ID，对于redis为空字符串。
   */
  UniqSubnetId?: string
  /**
   * 实例私有网络统一ID，对于redis为空字符串。
   */
  UniqVpcId?: string
  /**
   * 实例磁盘容量，对于Redis为0。
   */
  Volume?: number
}

/**
 * DescribeSqlExplainV2返回参数结构体
 */
export interface DescribeSqlExplainV2Response {
  /**
   * <p>数据库名，回显请求中的 Schema。</p>
   */
  Schema?: string
  /**
   * <p>SQL 文本，回显请求中的 SqlText。</p>
   */
  SqlText?: string
  /**
   * <p>SQL 涉及的表名列表。</p>
   */
  Tables?: Array<SqlExplainTableRefV2>
  /**
   * <p>执行计划详细信息。由数据库 EXPLAIN 输出透传，内容为 JSON 字符串，包含 Meta（列定义）与 Data（执行计划行）两部分；Format=JSON 时为 EXPLAIN FORMAT=JSON 的原始结果。</p>
   */
  Explain?: SqlExplainResultV2
  /**
   * <p>执行计划字段说明列表。仅当请求 Visual=true 或走 SqlTemplateKey 路径时返回，用于前端展示字段中文释义。</p>
   */
  FieldDesc?: Array<SqlExplainFieldDescV2>
  /**
   * <p>可视化执行计划树，当Visual=true时返回</p>
   */
  VisualExplain?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * redis key的内存占用等信息。
 */
export interface RedisKeySpaceData {
  /**
   * key名。
   */
  Key?: string
  /**
   * key类型。
   */
  Type?: string
  /**
   * key编码方式。包括 int、string、linkedlist、hashtable、skiplist、zipmap、ziplist、intset、quicklist、listpack。
   */
  Encoding?: string
  /**
   * key过期时间戳（毫秒），0代表未设置过期时间。
   */
  ExpireTime?: number
  /**
   * key内存大小，单位Byte。
   */
  Length?: number
  /**
   * 元素个数。
   */
  ItemCount?: number
  /**
   * 最大元素长度。
   */
  MaxElementSize?: number
  /**
   * 平均元素长度。
   */
  AveElementSize?: number
  /**
   * 所属分片序号。
   */
  ShardId?: string
  /**
   * key所属数据库编号。
   */
  Db?: number
}

/**
 * 参与死锁的单个事务。
 */
export interface DeadlockTransaction {
  /**
   * <p>事务最终状态。Rollback（被回滚，对应 IsVictim=true）/ Normal（正常，对应 IsVictim=false）/ Unknown（无 victim 信息）。</p>
   */
  Status?: string
  /**
   * <p>SQL Server 引擎内的事务 ID。同实例短期内唯一。与 Auxiliary 记录里的 transaction_id 对齐。</p>
   */
  TransactionId?: string
  /**
   * <p>本事务是否为牺牲事务。true 表示 SQL Server 已回滚该事务；false 表示正常提交；null 表示 XML 缺 VictimProcessIds 无法判定。</p>
   */
  IsVictim?: boolean
  /**
   * <p>该事务下的进程/会话列表。并行计划下同一事务可能包含多个 worker（SessionId 相同 ExecutionContextId 不同）。</p>
   */
  Sessions?: Array<DeadlockSession>
}

/**
 * DescribeRedisTopCostCommands返回参数结构体
 */
export interface DescribeRedisTopCostCommandsResponse {
  /**
   * 命令列表
   */
  TopCostCmdList?: Array<RedisCostCmd>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SQL Server 执行栈中的单个帧。
 */
export interface DeadlockFrame {
  /**
   * <p>帧对应的行号（存储过程内的行号）。</p>
   */
  Line?: number
  /**
   * <p>语句在存储过程文本内的起始字节偏移。</p>
   */
  StatementStart?: number
  /**
   * <p>存储过程名。adhoc 表示动态 SQL、非存过。</p>
   */
  ProcName?: string
  /**
   * <p>SQL 句柄（0x 十六进制字节），用于拉取具体语句文本和关联执行计划。</p>
   */
  SqlHandle?: string
  /**
   * <p>语句在存储过程文本内的结束字节偏移。StatementStart/StatementEnd 组合用于精确切片。</p>
   */
  StatementEnd?: number
}

/**
 * 通知模板
 */
export interface AlarmProfileList {
  /**
   * 0-不是 1-是
   */
  IsWebHook?: number
  /**
   * 接收告警用户数量
   */
  ReceiveUinCount?: number
  /**
   * 语言
   */
  Lang?: string
  /**
   * 模板类型
   */
  TemplateType?: string
  /**
   * 备注
   */
  Remark?: string
  /**
   * 接收组数量
   */
  ReceiveGroupCount?: number
  /**
   * 更新用户的uin
   */
  UpdateUin?: number
  /**
   * 接收类型
   */
  ReceiveType?: Array<number | bigint>
  /**
   * 接收用户信息
   */
  ReceiveInfo?: Array<ReceiveInfo>
  /**
   * 更新时间，格式: "yyyy-MM-dd HH:mm:ss"
   */
  UpdateTime?: string
  /**
   * 模板名
   */
  TemplateName?: string
  /**
   * 发送渠道
   */
  SendChannel?: Array<number | bigint>
  /**
   * 模板id
   */
  TemplateId?: number
  /**
   * webhook数量
   */
  WebHookCount?: number
}

/**
 * DescribeSecurityAuditLogExportTasks请求参数结构体
 */
export interface DescribeSecurityAuditLogExportTasksRequest {
  /**
   * 安全审计组Id。
   */
  SecAuditGroupId: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL。
   */
  Product: string
  /**
   * 日志导出任务Id列表。
   */
  AsyncRequestIds?: Array<number | bigint>
  /**
   * 偏移量，默认0。
   */
  Offset?: number
  /**
   * 返回数量，默认20，最大值为100。
   */
  Limit?: number
}

/**
 * MongoDB 产品表级（集合级）空间对象项，描述单个集合的空间使用统计信息。
 */
export interface MongoDBTableSpaceItem {
  /**
   * 应用 Id（AppId）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  AppId?: number
  /**
   * 实例 Id。
注意：此字段可能返回 null，表示取不到有效值。
   */
  InstanceId?: string
  /**
   * 数据库名。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Db?: string
  /**
   * 数据采集时间戳（毫秒）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Timestamp?: number
  /**
   * 磁盘占用大小（字节）。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SizeOnDisk?: number
  /**
   * 集合级空间使用明细。
注意：此字段可能返回 null，表示取不到有效值。
   */
  Collection?: MongoCollectionDetail
}

/**
 * DescribeSlowLogTimeSeriesStats返回参数结构体
 */
export interface DescribeSlowLogTimeSeriesStatsResponse {
  /**
   * 柱间单位时间间隔，单位为秒。
   */
  Period?: number
  /**
   * 单位时间间隔内慢日志数量统计。
   */
  TimeSeries?: Array<TimeSlice>
  /**
   * 单位时间间隔内的实例 cpu 利用率监控数据。
   */
  SeriesData?: MonitorMetricSeriesData
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeSlowLogTopSqls请求参数结构体
 */
export interface DescribeSlowLogTopSqlsRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>开始时间，如“2019-09-10 12:13:14”。</p>
   */
  StartTime: string
  /**
   * <p>截止时间，如“2019-09-11 10:13:14”，截止时间与开始时间的间隔小于7天。</p>
   */
  EndTime: string
  /**
   * <p>排序键，目前支持 QueryTime,ExecTimes,RowsSent,LockTime以及RowsExamined 等排序键，默认为QueryTime。<br>其中：<br>QueryTime-查询耗时<br>ExecTimes-执行次数<br>RowsSent-返回行数<br>LockTime-锁等待时间<br>RowsExamined-扫描行数</p>
   */
  SortBy?: string
  /**
   * <p>排序方式，支持ASC（升序）以及DESC（降序），默认为DESC。</p>
   */
  OrderBy?: string
  /**
   * <p>返回数量，默认为20，最大值为100。</p>
   */
  Limit?: number
  /**
   * <p>偏移量，默认为0。</p>
   */
  Offset?: number
  /**
   * <p>数据库名称数组。</p>
   */
  SchemaList?: Array<SchemaItem>
  /**
   * <p>服务产品类型，支持值包括： &quot;mysql&quot; - 云数据库 MySQL， &quot;cynosdb&quot; - 云数据库 CynosDB  for MySQL， &quot;tdstore&quot; - 云数据库TDSQL Boundless，&quot;sqlserver&quot; - 云数据库 SQL Server，默认为&quot;mysql&quot;。</p>
   */
  Product?: string
}

/**
 * redis延迟分布区间详情
 */
export interface CmdCostGroup {
  /**
   * 该延迟区间内命令数占总命令数百分比
   */
  Percent?: number
  /**
   * 延迟区间上界，单位ms
   */
  CostUpperLimit?: string
  /**
   * 延迟区间下界，单位ms
   */
  CostLowerLimit?: string
  /**
   * 该延迟区间内命令次数
   */
  Count?: number
}

/**
 * 会话统计信息（仅在请求 Statistics=true 时返回）。按 User/Host/DB/SqlTpl/Node 维度返回。
 */
export interface ProcessStatistics {
  /**
   * <p>按用户维度的统计列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  UserStatistics?: Array<StatItem>
  /**
   * <p>按主机维度的统计列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  HostStatistics?: Array<StatItem>
  /**
   * <p>按数据库维度的统计列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DBStatistics?: Array<StatItem>
  /**
   * <p>按SQL模板维度的统计列表。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlTplStatistics?: Array<SqlTplStatItem>
  /**
   * <p>按节点维度的统计列表（仅TDStore产品返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeStatistics?: Array<NodeStatItem>
}

/**
 * DescribeTableSpaceDataV2请求参数结构体
 */
export interface DescribeTableSpaceDataV2Request {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型（用于云 API 平台路由到对应产品后端）。取值：mysql / cynosdb / mariadb / postgres / mongodb / sqlserver 等。</p>
   */
  Product: string
  /**
   * <p>数据库名（PG 系产品的 schema 名；MongoDB 为 database 名；MySQL / CynosDB / SqlServer 为库名）。PostgreSQL / MySQL / CynosDB / SqlServer 必传；MongoDB 可不传（底层使用 optString(&quot;&quot;), 不传时按空库名查询）。</p>
   */
  TableSchema: string
  /**
   * <p>表名（MongoDB 场景下为 collection 名，如 oplog.rs）。PostgreSQL / MySQL / CynosDB / SqlServer 必传；MongoDB 可不传（底层对该字段为空时直接返回空列表而非报错）。</p>
   */
  TableName: string
  /**
   * <p>表所在的 Catalog（数据库目录）名。PostgreSQL / TBase 等 PG 系产品必传（例如 postgres），用于唯一定位 (catalog, schema, name) 三元组；MySQL / CynosDB / MongoDB / SqlServer 等非 PG 系产品可不传。</p>
   */
  TableCatalog?: string
  /**
   * <p>查询日期，格式：yyyy-MM-dd。MySQL / CynosDB / PostgreSQL / SqlServer 可选（默认当天）；MongoDB 本接口不读取该字段（底层通过 dbbrain.collInfo 直接查询实时集合空间，不区分日期）。</p>
   */
  Date?: string
  /**
   * <p>排序字段。本接口（单表/单集合明细查询）均为可选：MySQL / CynosDB 可选，默认按 total_length 排序；PostgreSQL 可选，默认按 relation_size 排序；SqlServer 本接口不消费该字段的值；MongoDB 本接口完全不读取该字段。如需在 Top 表/库场景使用排序，请改用 DescribeTopSpaceTablesV2 / DescribeTopSpaceSchemasV2 接口。</p>
   */
  SortBy?: string
  /**
   * <p>返回条数上限，默认 20，最大 100。MySQL / CynosDB / PostgreSQL 本接口会读取该参数控制明细条数；MongoDB 本接口不读取该字段（底层按入参 TableName 精确匹配返回集合明细，不受 Limit 控制）；SqlServer 本接口会校验但不消费其值。</p>
   */
  Limit?: number
  /**
   * <p>MongoDB 专用——表名/集合名是否按正则模糊匹配。默认 true。其他产品忽略该字段。</p>
   */
  Regex?: boolean
}

/**
 * CreateIgnoreDiagRecord请求参数结构体
 */
export interface CreateIgnoreDiagRecordRequest {
  /**
   * <p>实例ID。</p>
   */
  InstanceId: string
  /**
   * <p>服务产品类型，取值：mysql（云数据库 MySQL）、cynosdb（TDSQL-C MySQL 版）、dcdb（TDSQL MySQL 版）、mariadb（TDSQL MariaDB 版）、redis（云数据库 Redis）、mongodb（云数据库 MongoDB）、postgres（云数据库 PostgreSQL）。</p>
   */
  Product: string
  /**
   * <p>诊断项名称，用于指定需要忽略或取消忽略的诊断事件类型。</p>
   */
  DiagItem: string
  /**
   * <p>忽略状态，取值：1（取消忽略），2（忽略）。</p>
   */
  Status: number
}

/**
 * 指标信息。
 */
export interface IssueTypeInfo {
  /**
   * 指标分类：AVAILABILITY：可用性，MAINTAINABILITY：可维护性，PERFORMANCE，性能，RELIABILITY可靠性。
   */
  IssueType: string
  /**
   * 异常事件。
   */
  Events: Array<EventInfo>
  /**
   * 异常事件总数。
   */
  TotalCount: number
}

/**
 * DescribeRedisCommandOverview返回参数结构体
 */
export interface DescribeRedisCommandOverviewResponse {
  /**
   * redis访问命令统计
   */
  CmdList?: Array<RedisCmdInfo>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSqlFilter返回参数结构体
 */
export interface CreateSqlFilterResponse {
  /**
   * 限流任务ID。
   */
  FilterId?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTopSpaceSchemas返回参数结构体
 */
export interface DescribeTopSpaceSchemasResponse {
  /**
   * 返回的Top库空间统计信息列表。
   */
  TopSpaceSchemas?: Array<SchemaSpaceData>
  /**
   * 采集库空间数据的时间戳（秒）。
   */
  Timestamp?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例id
 */
export interface InstanceID {
  /**
   * 实例id
   */
  InstanceId?: string
}

/**
 * CancelDBAutonomyAction请求参数结构体
 */
export interface CancelDBAutonomyActionRequest {
  /**
   * 自治任务ID。
   */
  ActionId: number
  /**
   * 实列ID。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值包括： "redis" - 云数据库 Redis。
   */
  Product: string
}

/**
 * DeleteDBDiagReportTasks请求参数结构体
 */
export interface DeleteDBDiagReportTasksRequest {
  /**
   * 需要删除的任务id列表。可通过[查询健康报告生成任务列表](https://cloud.tencent.com/document/product/1130/57805)获取
   */
  AsyncRequestIds: Array<number | bigint>
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 服务产品类型，支持值："mysql" - 云数据库 MySQL；"cynosdb" - 云数据库 TDSQL-C for MySQL，"dbbrain-mysql" - 自建 MySQL，"redis" - 云数据库 Redis，默认为"mysql"。
   */
  Product?: string
}

/**
 * DescribeRedisBigKeyAnalysisTasks请求参数结构体
 */
export interface DescribeRedisBigKeyAnalysisTasksRequest {
  /**
   * 服务产品类型，支持值包括 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * 实例ID。
   */
  InstanceId: string
  /**
   * 查询数目，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
}

/**
 * MySQL 系列产品单个会话项。
 */
export interface MySqlProcessItem {
  /**
   * <p>线程ID。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ID?: string
  /**
   * <p>线程的操作账号名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  User?: string
  /**
   * <p>线程的操作主机地址。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Host?: string
  /**
   * <p>线程的操作数据库。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DB?: string
  /**
   * <p>线程的操作状态。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  State?: string
  /**
   * <p>线程的执行类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Command?: string
  /**
   * <p>线程的操作时长，单位秒。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time?: string
  /**
   * <p>线程的操作语句。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Info?: string
  /**
   * <p>SQL 类型。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlType?: string
  /**
   * <p>节点ID（仅 TDStore 产品返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  NodeId?: string
}

/**
 * DescribeAuditLogFiles请求参数结构体
 */
export interface DescribeAuditLogFilesRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB for MariaDB， "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL， "postgres" - 云数据库 PostgreSQL
   */
  Product: string
  /**
   * 该字段规则如下： 当product为"dcdb"则输入"dcdb"， 当product为"mariadb"则输入"mariadb"， 当product为"mysql"则输入"mysql"， 当product为"cynosdb"则输入"mysql"， 当product为"postgres"则输入"postgres"。
   */
  NodeRequestType: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
  /**
   * 查询数目，默认为20，最大为100。
   */
  Limit?: number
}

/**
 * MySQL 系列产品空间对象项（单表明细）。
 */
export interface MysqlSpaceObjectItem {
  /**
   * <p>数据库名。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableSchema?: string
  /**
   * <p>表名（Level=TABLE时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableName?: string
  /**
   * <p>存储引擎（Level=TABLE时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Engine?: string
  /**
   * <p>表状态（仅单表查询 DescribeTableSpaceDataV2 返回；取值：-1 表示库表最新一次采集不到或实例超限不拉取，0 正在拉取，1 拉取完成；该字段仅针对实例级别）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableStatus?: number
  /**
   * <p>行数。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableRows?: number
  /**
   * <p>总使用空间（MB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TotalLength?: number
  /**
   * <p>数据空间（MB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataLength?: number
  /**
   * <p>索引空间（MB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IndexLength?: number
  /**
   * <p>碎片空间（MB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DataFree?: number
  /**
   * <p>碎片率（%）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  FragRatio?: number
  /**
   * <p>物理文件大小（MB）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PhysicalFileSize?: number
}

/**
 * DeleteAuditLogFile请求参数结构体
 */
export interface DeleteAuditLogFileRequest {
  /**
   * 服务产品类型，支持值包括： "dcdb" - 云数据库 Tdsql， "mariadb" - 云数据库 MariaDB for MariaDB， "mysql" - 云数据库 MySQL， "cynosdb" - 云数据库 CynosDB for MySQL， "postgres" - 云数据库 PostgreSQL。
   */
  Product: string
  /**
   * NodeRequestType主要标识数据库产品类型，与Product保持一致。该字段规则如下： 当product为"dcdb"则输入"dcdb"， 当product为"mariadb"则输入"mariadb"， 当product为"mysql"则输入"mysql"， 当product为"cynosdb"则输入"mysql"， 当product为"postgres"则输入"postgres"。
   */
  NodeRequestType: string
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 审计日志文件生成异步任务ID。可通过[查询审计日志文件](https://cloud.tencent.com/document/product/1130/90371)获得。
   */
  AsyncRequestId: number
}

/**
 * DescribeRedisTopHotKeys请求参数结构体
 */
export interface DescribeRedisTopHotKeysRequest {
  /**
   * 实例 ID。可通过 [DescribeDiagDBInstances](https://cloud.tencent.com/document/api/1130/57798) 接口获取。
   */
  InstanceId: string
  /**
   * 开始时间，如“2024-09-22T00:00:00+00:00”。0天 < 当前服务器时间 - 开始时间 <= 10天。
   */
  StartTime: string
  /**
   * 结束时间，如“2024-09-22T01:00:00+00:00”，0天 < 结束时间 - 开始时间 <= 10天。
   */
  EndTime: string
  /**
   * 服务产品类型，仅仅支持值 "redis" - 云数据库 Redis。
   */
  Product: string
  /**
   * Redis 节点数组。
   */
  InstanceNodeIds?: Array<string>
  /**
   * top 数目，默认为20，最大值为100。
   */
  Limit?: number
  /**
   * 偏移量，默认为0。
   */
  Offset?: number
}

/**
 * redis key前缀空间信息
 */
export interface RedisPreKeySpaceData {
  /**
   * 平均元素长度。
   */
  AveElementSize: number
  /**
   * 总占用内存（Byte）。
   */
  Length: number
  /**
   * key前缀。
   */
  KeyPreIndex: string
  /**
   * 元素数量。
   */
  ItemCount: number
  /**
   * key个数。
   */
  Count: number
  /**
   * 最大元素长度。
   */
  MaxElementSize: number
}

/**
 * CreateSchedulerMailProfile返回参数结构体
 */
export interface CreateSchedulerMailProfileResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CancelRedisBigKeyAnalysisTasks返回参数结构体
 */
export interface CancelRedisBigKeyAnalysisTasksResponse {
  /**
   * 终止大Key任务结果；0-成功。
   */
  Status?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SQL Server 产品的会话列表结果。
 */
export interface SqlServerProcessResult {
  /**
   * <p>会话列表数据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessList?: SqlServerProcessList
  /**
   * <p>会话统计信息（仅在请求中 Statistics=true 时返回）。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessStatistics?: ProcessStatistics
}

/**
 * DescribeProcessListV2返回参数结构体
 */
export interface DescribeProcessListV2Response {
  /**
   * <p>MySQL系列产品（mysql/cynosdb/tdstore/dcdb/mariadb）的会话列表结果。当产品为 mysql/cynosdb/tdstore/dcdb/mariadb 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MysqlResult?: MysqlProcessResult
  /**
   * <p>MongoDB产品的会话列表结果。当产品为 mongodb 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongodbResult?: MongodbProcessResult
  /**
   * <p>PostgreSQL产品的会话列表结果。当产品为 postgres 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgresResult?: PostgresProcessResult
  /**
   * <p>Redis产品的会话列表结果。当产品为 redis 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  RedisResult?: RedisProcessResult
  /**
   * <p>SQL Server产品的会话列表结果。当产品为 sqlserver 时返回。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SqlserverResult?: SqlServerProcessResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeUserSqlAdvice请求参数结构体
 */
export interface DescribeUserSqlAdviceRequest {
  /**
   * <p>实例 ID。可通过 <a href="https://cloud.tencent.com/document/api/1130/57798">DescribeDiagDBInstances</a> 接口获取。</p>
   */
  InstanceId: string
  /**
   * <p>SQL语句。</p>
   */
  SqlText: string
  /**
   * <p>库名。</p>
   */
  Schema?: string
  /**
   * <p>服务产品类型，支持值&quot;dcdb&quot; - 云数据库TDSQL MySQL；&quot;mysql&quot; - 云数据库 MySQL；&quot;cynosdb&quot; - 云数据库 TDSQL-C for MySQL；&quot;dbbrain-mysql&quot; - 自建 MySQL，默认为&quot;mysql&quot;。</p>
   */
  Product?: string
}

/**
 * redis top慢日志聚合详情。
 */
export interface SlowLogAgg {
  /**
   * 命令模板。
   */
  Cmd?: string
  /**
   * 命令详情。
   */
  Detail?: string
  /**
   * 执行次数。
   */
  ExecTimes?: number
  /**
   * 总耗时。单位：s
   */
  QueryTime?: number
  /**
   * 平均执行时间。单位：s
   */
  QueryTimeAvg?: number
  /**
   * 最大执行时间。单位：s
   */
  QueryTimeMax?: number
  /**
   * 最小执行时间。单位：s
   */
  QueryTimeMin?: number
  /**
   * 总耗时占比。单位：%
   */
  QueryTimeRatio?: number
}

/**
 * DescribeSecurityAuditLogDownloadUrls返回参数结构体
 */
export interface DescribeSecurityAuditLogDownloadUrlsResponse {
  /**
   * 导出结果的COS链接列表。当结果集很大时，可能会切分为多个url下载。
   */
  Urls: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MongoDB 产品的会话列表结果。
 */
export interface MongodbProcessResult {
  /**
   * <p>会话列表数据。</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ProcessList?: MongoDBProcessList
}
