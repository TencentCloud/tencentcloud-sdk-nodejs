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
 * consumer信息
 */
export interface GroupInfoMember {
  /**
   * coordinator 为消费分组中的消费者生成的唯一 ID
   */
  MemberId?: string
  /**
   * 客户消费者 SDK 自己设置的 client.id 信息
   */
  ClientId?: string
  /**
   * 一般存储客户的 IP 地址
   */
  ClientHost?: string
  /**
   * 存储着分配给该消费者的 partition 信息
   */
  Assignment?: Assignment
}

/**
 * 分区和位移
 */
export interface PartitionOffset {
  /**
   * 分区
   */
  Partition?: string
  /**
   * 位点偏移量
   */
  Offset?: number
}

/**
 * DescribeACL请求参数结构体
 */
export interface DescribeACLRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * Acl资源类型，(2:TOPIC，3:GROUP，4:CLUSTER)
   */
  ResourceType: number
  /**
   * 资源名称，和resourceType相关，如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称，当resourceType为CLUSTER时，该字段可为空。
   */
  ResourceName?: string
  /**
   * 偏移位置
   */
  Offset?: number
  /**
   * 个数限制，默认值为50，最大值为50。
   */
  Limit?: number
  /**
   * 关键字匹配
   * @deprecated
   */
  SearchWord?: string
}

/**
 * DescribeTopicSyncReplica返回参数结构体
 */
export interface DescribeTopicSyncReplicaResponse {
  /**
   * <p>返回topic 副本详情</p>
   */
  Result?: TopicInSyncReplicaResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FetchMessageByOffset请求参数结构体
 */
export interface FetchMessageByOffsetRequest {
  /**
   * <p>ckafka集群实例Id，可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>主题名，可通过<a href="https://cloud.tencent.com/document/product/597/40847">DescribeTopic</a>接口获取</p>
   */
  Topic: string
  /**
   * <p>分区id</p>
   */
  Partition: number
  /**
   * <p>位点信息</p>
   */
  Offset: number
}

/**
 * 查询连接源具体数据的返参
 */
export interface DescribeConnectResourceResp {
  /**
   * <p>连接源的Id</p>
   */
  ResourceId?: string
  /**
   * <p>连接源名称</p>
   */
  ResourceName?: string
  /**
   * <p>连接源描述</p>
   */
  Description?: string
  /**
   * <p>连接源类型</p>
   */
  Type?: string
  /**
   * <p>连接源的状态  枚举值: -1 (创建失败) 、0 (创建中) 、 1 (运行中)、 2 (删除中) 、 4 (删除失败) 、 5 (配置更改中) 、 6 (配置更改失败) 、 7 (异常)</p>
   */
  Status?: number
  /**
   * <p>连接源的创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>连接源的异常信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>连接源的当前所处步骤</p>
   */
  CurrentStep?: string
  /**
   * <p>步骤列表</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StepList?: Array<string>
  /**
   * <p>MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MySQLConnectParam?: MySQLConnectParam
  /**
   * <p>PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgreSQLConnectParam?: PostgreSQLConnectParam
  /**
   * <p>Dts配置，Type为DTS时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DtsConnectParam?: DtsConnectParam
  /**
   * <p>MongoDB配置，Type为MONGODB时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongoDBConnectParam?: MongoDBConnectParam
  /**
   * <p>Es配置，Type为ES时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsConnectParam?: EsConnectParam
  /**
   * <p>ClickHouse配置，Type为CLICKHOUSE时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClickHouseConnectParam?: ClickHouseConnectParam
  /**
   * <p>MariaDB配置，Type为MARIADB时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MariaDBConnectParam?: MariaDBConnectParam
  /**
   * <p>SQLServer配置，Type为SQLSERVER时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SQLServerConnectParam?: SQLServerConnectParam
  /**
   * <p>Ctsdb配置，Type为CTSDB时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CtsdbConnectParam?: CtsdbConnectParam
  /**
   * <p>Doris 配置，Type 为 DORIS 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DorisConnectParam?: DorisConnectParam
  /**
   * <p>Kafka配置，Type 为 KAFKA 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KafkaConnectParam?: KafkaConnectParam
  /**
   * <p>MQTT配置，Type 为 MQTT 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MqttConnectParam?: MqttConnectParam
  /**
   * <p>Iceberg配置，Type为ICEBERG时返回</p>
   */
  IcebergConnectParam?: IcebergConnectParam
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>iceberg数据库和表信息</p>
   */
  IcebergDatabases?: Array<IcebergDatabaseInfo>
}

/**
 * AuthorizeToken返回参数结构体
 */
export interface AuthorizeTokenResponse {
  /**
   * 0 成功
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Iceberg连接源参数
 */
export interface IcebergConnectParam {
  /**
   * <p>EMR实例的HiveMetaStore节点IP</p><p>参数格式：多个使用英文分号;分隔</p><p>创建连接时必选，编辑连接时不接收该参数</p>
   */
  ServiceVip?: string
  /**
   * <p>EMR实例ID</p><p>创建连接时必选，编辑连接时不接收该参数</p>
   */
  Resource?: string
  /**
   * <p>EMR实例的集群网络vpcId</p><p>创建连接时必选，编辑连接时不接收该参数</p>
   */
  UniqVpcId?: string
  /**
   * <p>认证类型</p><p>枚举值：</p><ul><li>NONE： 无认证</li><li>KERBEROS： Kerberos认证</li></ul><p>开启Kerberos认证的EMR实例，此处需传入KERBEROS，创建连接时必选，编辑连接时非必选</p>
   */
  AuthType?: string
  /**
   * <p>EMR实例的HiveMetaStore节点IP绑定的弹性网卡Id列表</p><p>数量和顺序必须与ServiceVip字段中的多个IP对应，创建连接时必选，编辑连接时不接收该参数</p>
   */
  EniIdList?: Array<string>
  /**
   * <p>Catalog数据目录类型</p><p>枚举值：</p><ul><li>HIVE： Hive Catalog</li></ul><p>默认值：HIVE</p><p>仅支持Hive Catalog</p>
   */
  CatalogType?: string
  /**
   * <p>用于Kerberos认证的user.keytab文件的内容</p><p>入参限制：文件内容需使用Base64编码</p><p>AuthType为KERBEROS时必传</p>
   */
  KeyTabContent?: string
  /**
   * <p>用于Kerberos认证的krb5.conf文件的内容</p><p>入参限制：文件内容需使用Base64编码</p><p>AuthType为KERBEROS时必传</p>
   */
  KRB5ConfContent?: string
  /**
   * <p>用户的Kerberos身份凭证</p>
   */
  KerberosUserPrincipal?: string
  /**
   * <p>HiveMetastore服务端配置的Kerberos Principal</p><p>hive-site.xml中hive.metastore.kerberos.principal的值</p>
   */
  KerberosPrincipal?: string
  /**
   * <p>是否更新并重启所有关联的连接器任务</p><p>编辑连接时使用，如果不传，则根据认证类型及认证参数是否发生变化，来判断是否更新并重启所有关联的连接器任务</p>
   */
  IsUpdate?: boolean
}

/**
 * Es类型入参
 */
export interface EsParam {
  /**
   * <p>Es实例资源Id</p>
   */
  Resource: string
  /**
   * <p>Es的连接port</p>
   */
  Port?: number
  /**
   * <p>Es用户名</p>
   */
  UserName?: string
  /**
   * <p>Es密码</p>
   */
  Password?: string
  /**
   * <p>是否为自建集群</p>
   */
  SelfBuilt?: boolean
  /**
   * <p>实例vip</p>
   */
  ServiceVip?: string
  /**
   * <p>实例的vpcId</p>
   */
  UniqVpcId?: string
  /**
   * <p>Es是否抛弃解析失败的消息</p>
   */
  DropInvalidMessage?: boolean
  /**
   * <p>Es自定义index名称</p>
   */
  Index?: string
  /**
   * <p>Es自定义日期后缀</p>
   */
  DateFormat?: string
  /**
   * <p>非json格式数据的自定义key</p>
   */
  ContentKey?: string
  /**
   * <p>Es是否抛弃非json格式的消息</p>
   */
  DropInvalidJsonMessage?: boolean
  /**
   * <p>转储到Es中的文档ID取值字段名</p>
   */
  DocumentIdField?: string
  /**
   * <p>Es自定义index名称的类型，STRING，JSONPATH，默认为STRING</p>
   */
  IndexType?: string
  /**
   * <p>当设置成员参数DropInvalidMessageToCls设置为true时,DropInvalidMessage参数失效</p>
   */
  DropCls?: DropCls
  /**
   * <p>转储到ES的消息为Database的binlog时，如果需要同步数据库操作，即增删改的操作到ES时填写数据库表主键</p>
   */
  DatabasePrimaryKey?: string
  /**
   * <p>死信队列</p>
   */
  DropDlq?: FailureParam
  /**
   * <p>使用数据订阅格式导入 es 时，消息与 es 索引字段映射关系。不填默认为默认字段匹配</p>
   */
  RecordMappingList?: Array<EsRecordMapping>
  /**
   * <p>消息要映射为 es 索引中 @timestamp 的字段，如果当前配置为空，则使用消息的时间戳进行映射</p>
   */
  DateField?: string
  /**
   * <p>用来区分当前索引映射，属于新建索引还是存量索引。&quot;EXIST_MAPPING&quot;：从存量索引中选择；&quot;NEW_MAPPING&quot;：新建索引</p>
   */
  RecordMappingMode?: string
  /**
   * <p>集群版 ES 连接协议，默认http协议</p><p>枚举值：</p><ul><li>http： http协议</li><li>https： https协议</li></ul>
   */
  Protocol?: string
  /**
   * <p>用户选择数据订阅任务的数据（如DTS）时，源数据的格式</p><p>枚举值：</p><ul><li>Debezium： Debezium格式json</li><li>Canal： Canal格式json</li></ul>
   */
  SourceDataFormat?: string
}

/**
 * DescribeAclRule返回参数结构体
 */
export interface DescribeAclRuleResponse {
  /**
   * 返回的AclRule结果集对象
   */
  Result?: AclRuleResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Dts类型入参
 */
export interface DtsParam {
  /**
   * Dts实例Id
   */
  Resource: string
  /**
   * Dts的连接ip
   */
  Ip?: string
  /**
   * Dts的连接port
   */
  Port?: number
  /**
   * Dts订阅的topic
   */
  Topic?: string
  /**
   * Dts消费分组的Id
   */
  GroupId?: string
  /**
   * Dts消费分组的账号
   */
  GroupUser?: string
  /**
   * Dts消费分组的密码
   */
  GroupPassword?: string
  /**
   * false同步原始数据，true同步解析后的json格式数据,默认true
   */
  TranSql?: boolean
}

/**
 * CancelAuthorizationToken请求参数结构体
 */
export interface CancelAuthorizationTokenRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 用户
   */
  User: string
  /**
   * token串
   */
  Tokens: string
}

/**
 * MongoDB类型入参
 */
export interface MongoDBParam {
  /**
   * MongoDB的数据库名称
   */
  Database: string
  /**
   * MongoDB的集群
   */
  Collection: string
  /**
   * 是否复制存量数据，默认传参true
   */
  CopyExisting: boolean
  /**
   * 实例资源
   */
  Resource: string
  /**
   * MongoDB的连接ip
   */
  Ip?: string
  /**
   * MongoDB的连接port
   */
  Port?: number
  /**
   * MongoDB数据库用户名
   */
  UserName?: string
  /**
   * MongoDB数据库密码
   */
  Password?: string
  /**
   * 监听事件类型，为空时表示全选。取值包括insert,update,replace,delete,invalidate,drop,dropdatabase,rename，多个类型间使用,逗号分隔
   */
  ListeningEvent?: string
  /**
   * 主从优先级，默认主节点
   */
  ReadPreference?: string
  /**
   * 聚合管道
   */
  Pipeline?: string
  /**
   * 是否为自建集群
   */
  SelfBuilt?: boolean
}

/**
 * DeleteTopic请求参数结构体
 */
export interface DeleteTopicRequest {
  /**
   * <p>ckafka 实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>ckafka 主题名称</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40847">DescribeTopic</a></p>
   */
  TopicName: string
}

/**
 * FetchMessageListByOffset请求参数结构体
 */
export interface FetchMessageListByOffsetRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>主题名</p>
   */
  Topic: string
  /**
   * <p>分区id</p>
   */
  Partition: number
  /**
   * <p>位点信息</p>
   */
  Offset: number
  /**
   * <p>最大查询条数，默认20，最大20</p>
   */
  SinglePartitionRecordNumber?: number
}

/**
 * 地域实体对象
 */
export interface Region {
  /**
   * 地域ID
   */
  RegionId?: number
  /**
   * 地域名称
   */
  RegionName?: string
  /**
   * 区域名称
   */
  AreaName?: string
  /**
   * 地域代码
   */
  RegionCode?: string
  /**
   * 地域代码（V3版本）
   */
  RegionCodeV3?: string
  /**
   * NONE:默认值不支持任何特殊类型 实例类型
   */
  Support?: string
  /**
   * 是否支持ipv6, 0：表示不支持，1：表示支持
   */
  Ipv6?: number
  /**
   * 是否支持跨可用区, 0：表示不支持，1：表示支持
   */
  MultiZone?: number
}

/**
 * CreateAclRule请求参数结构体
 */
export interface CreateAclRuleRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * Acl资源类型,目前只支持Topic,枚举值列表：Topic
   */
  ResourceType: string
  /**
   * ACL规则匹配类型，目前支持前缀匹配与预设策略，枚举值列表：PREFIXED/PRESET
   */
  PatternType: string
  /**
   * 规则名称
   */
  RuleName: string
  /**
   * 设置的ACL规则列表
   */
  RuleList: Array<AclRuleInfo>
  /**
   * 表示前缀匹配的前缀的值 (当PatternType取值为PREFIXED时，此参数必填)
   */
  Pattern?: string
  /**
   * 预设ACL规则是否应用到新增的topic中。默认为0，表示否。取值为1时表示是。
   */
  IsApplied?: number
  /**
   * ACL规则的备注
   */
  Comment?: string
}

/**
 * 路由列表过滤器
 */
export interface RouteFilter {
  /**
   * 过滤名称,目前支持security-group-id,按安全组关联过滤
   */
  Name?: string
  /**
   * 过滤值,当过滤名称为security-group-id时仅支持传单个value
   */
  Values?: Array<string>
  /**
   * 过滤关系,支持IN和NOT_IN,默认为IN
   */
  Relation?: string
}

/**
 * DescribeInstancesDetail返回参数结构体
 */
export interface DescribeInstancesDetailResponse {
  /**
   * <p>返回的实例详情结果对象</p>
   */
  Result?: InstanceDetailResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例路由
 */
export interface InstanceRoute {
  /**
   * ckafka集群实例Id
   */
  InstanceId: string
  /**
   * 路由Id
   */
  RouteId: number
}

/**
 * DescribeTaskStatus请求参数结构体
 */
export interface DescribeTaskStatusRequest {
  /**
   * 流程Id
   */
  FlowId: number
}

/**
 * DescribeAclRule请求参数结构体
 */
export interface DescribeAclRuleRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * ACL规则名
   */
  RuleName?: string
  /**
   * ACL规则匹配类型 （PREFIXED：前缀匹配，PRESET：预设策略）
   */
  PatternType?: string
  /**
   * 是否读取简略的ACL规则，默认值为false，表示不读取简略的ACL规则。
   */
  IsSimplified?: boolean
}

/**
 * RestartDatahubTask请求参数结构体
 */
export interface RestartDatahubTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
}

/**
 * 操作型结果返回值
 */
export interface JgwOperateResponse {
  /**
   * <p>返回的code，0为正常，非0为错误</p>
   */
  ReturnCode?: string
  /**
   * <p>成功消息</p>
   */
  ReturnMessage?: string
  /**
   * <p>操作型返回的Data数据,可能有flowId等</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Data?: OperateResponseData
}

/**
 * 创建MQTT 为Source的Data Hub Task参数
 */
export interface MqttParam {
  /**
   * <p>需要同步的MQTT Topic列表, CSV格式</p>
   */
  Topics: string
  /**
   * <p>用于控制会话的持久性。cleanSession 为true时，连接时会创建一个全新的会话。 cleanSession = false时，连接时会恢复之前的会话。</p>
   */
  CleanSession: boolean
  /**
   * <p>MQTT instance-id</p>
   */
  Resource?: string
  /**
   * <p>MQTT实例VIP</p>
   */
  Ip?: string
  /**
   * <p>MQTT VIP 端口</p>
   */
  Port?: number
  /**
   * <p>MQTT实例用户名</p>
   */
  UserName?: string
  /**
   * <p>MQTT实例内账户密码</p>
   */
  Password?: string
  /**
   * <p>QoS</p>
   */
  Qos?: number
  /**
   * <p>tasks.max 订阅Topic的并发Task个数, 默认为1; 当设置大于1时, 使用Shared Subscription</p>
   */
  MaxTasks?: number
  /**
   * <p>MQTT 实例的Service VIP</p>
   */
  ServiceVip?: string
  /**
   * <p>MQTT实例的VPC ID</p>
   */
  UniqVpcId?: string
  /**
   * <p>是否为自建集群, MQTT只支持非自建集群</p>
   */
  SelfBuilt?: boolean
  /**
   * <p>MQTT消息过滤sql语句</p>
   */
  SqlFilter?: string
}

/**
 * broker维度topic 流量排行指标
 */
export interface BrokerTopicFlowData {
  /**
   * 主题名
   */
  TopicName?: string
  /**
   * 主题Id
   */
  TopicId?: string
  /**
   * Topic 流量(MB)
   */
  TopicTraffic?: string
}

/**
 * CreateSystemMaintenanceTime请求参数结构体
 */
export interface CreateSystemMaintenanceTimeRequest {
  /**
   * <p>ckafka集群实例Id</p>
   */
  InstanceId: string
  /**
   * <p>持续维护时长，1-24小时</p>
   */
  Duration: number
  /**
   * <p>维护时长，第一位表示周一，0表示不维护，1表示维护</p>
   */
  Week: Array<number | bigint>
  /**
   * <p>每天维护窗口打开时间</p>
   */
  StartTime: string
}

/**
 * 实例详情中的标签对象
 */
export interface Tag {
  /**
   * 标签的key
   */
  TagKey: string
  /**
   * 标签的值
   */
  TagValue: string
}

/**
 * ModifyAclRule返回参数结构体
 */
export interface ModifyAclRuleResponse {
  /**
   * <p>规则的唯一表示Key</p>
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMetaDataAndOffsetSyncDatahubTask请求参数结构体
 */
export interface CreateMetaDataAndOffsetSyncDatahubTaskRequest {
  /**
   * <p>任务名称</p><p>参数格式：task-test</p><p>64字符内</p>
   */
  TaskName: string
  /**
   * <p>同步源连接</p><p>参数格式：resource-test</p>
   */
  SourceResourceId: string
  /**
   * <p>同步目标链接</p><p>参数格式：resource-test</p>
   */
  TargetResourceId: string
  /**
   * <p>连接器任务描述</p><p>128字符内</p>
   */
  Description?: string
  /**
   * <p>Offset类型，最开始位置earliest，最新位置latest</p><p>枚举值：</p><ul><li>earliest： 最开始位置</li><li>latest： 最新位置</li></ul>
   */
  OffsetType?: string
  /**
   * <p>正则匹配Topic列表</p><p>与TopicList参数二选一</p>
   */
  TopicRegularExpression?: string
  /**
   * <p>多选topic列表</p><p>与TopicRegularExpression参数二选一</p>
   */
  TopicList?: Array<string>
  /**
   * <p>Topic 前缀</p>
   */
  Prefix?: string
  /**
   * <p>Topic前缀分隔符</p><p>仅支持 &quot;.&quot; / &quot;-&quot; / &quot;_&quot;</p>
   */
  Separator?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * record 与数据库表的映射关系
 */
export interface RecordMapping {
  /**
   * 消息的 key 名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  JsonKey?: string
  /**
   * 消息类型
   */
  Type?: string
  /**
   * 消息是否允许为空
注意：此字段可能返回 null，表示取不到有效值。
   */
  AllowNull?: boolean
  /**
   * 对应映射列名称
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnName?: string
  /**
   * 数据库表额外字段
注意：此字段可能返回 null，表示取不到有效值。
   */
  ExtraInfo?: string
  /**
   * 当前列大小
注意：此字段可能返回 null，表示取不到有效值。
   */
  ColumnSize?: string
  /**
   * 当前列精度
注意：此字段可能返回 null，表示取不到有效值。
   */
  DecimalDigits?: string
  /**
   * 是否为自增列
注意：此字段可能返回 null，表示取不到有效值。
   */
  AutoIncrement?: boolean
  /**
   * 数据库表默认参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DefaultValue?: string
}

/**
 * 安全组路由信息
 */
export interface SecurityGroupRoute {
  /**
   * 路由信息
   */
  InstanceRoute?: InstanceRoute
  /**
   * 关联的安全组列表
   */
  SecurityGroupIds?: Array<string>
  /**
   * ckafka集群实例名称
   */
  InstanceName?: string
  /**
   * 路由vpcId
   */
  VpcId?: string
  /**
   * 路由vip
   */
  Vip?: string
}

/**
 * MongoDB修改连接源参数
 */
export interface MongoDBModifyConnectParam {
  /**
   * MongoDB连接源的实例资源【不支持修改】
   */
  Resource: string
  /**
   * MongoDB的连接port【不支持修改】
   */
  Port?: number
  /**
   * MongoDB连接源的实例vip【不支持修改】
   */
  ServiceVip?: string
  /**
   * MongoDB连接源的vpcId【不支持修改】
   */
  UniqVpcId?: string
  /**
   * MongoDB连接源的用户名
   */
  UserName?: string
  /**
   * MongoDB连接源的密码
   */
  Password?: string
  /**
   * MongoDB连接源是否为自建集群【不支持修改】
   */
  SelfBuilt?: boolean
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
}

/**
 * FetchMessageListByOffset返回参数结构体
 */
export interface FetchMessageListByOffsetResponse {
  /**
   * <p>返回结果。注意，列表中不返回具体的消息内容（key、value），如果需要查询具体消息内容，请使用FetchMessageByOffset接口</p>
   */
  Result?: Array<ConsumerRecord>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRouteTriggerTime请求参数结构体
 */
export interface DeleteRouteTriggerTimeRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 修改删除路由的定时时间
   */
  DelayTime: string
}

/**
 * CreatePostPaidInstance请求参数结构体
 */
export interface CreatePostPaidInstanceRequest {
  /**
   * <p>私有网络Id,可通过<a href="https://cloud.tencent.com/document/product/215/15778">DescribeVpcs</a>接口获取</p>
   */
  VpcId: string
  /**
   * <p>子网Id,可通过<a href="https://cloud.tencent.com/document/product/215/15784">DescribeSubnets</a>接口获取</p>
   */
  SubnetId: string
  /**
   * <p>ckafka集群实例名称，是一个长度不超过128的任意字符。</p>
   */
  InstanceName?: string
  /**
   * <p>国际站标准版实例规格。目前只有国际站标准版使用当前字段区分规格，国内站标准版使用峰值带宽区分规格。除了国际站标准版外的所有实例填写 1 即可。国际站标准版实例：入门型(general)]填写1；[标准型(standard)]填写2；[进阶型(advanced)]填写3；[容量型(capacity)]填写4；[高阶型1(specialized-1)]填写5；[高阶型2(specialized-2)]填写6；[高阶型3(specialized-3)]填写7；[高阶型4(specialized-4)]填写8。</p>
   */
  InstanceType?: number
  /**
   * <p>实例日志的默认最长保留时间，单位分钟。不传入该参数时默认为 1440 分钟（1天），最大30天。当 topic 显式设置消息保留时间时，以 topic 保留时间为准</p>
   */
  MsgRetentionTime?: number
  /**
   * <p>创建实例时可以选择集群Id, 该入参表示集群Id。不指定实例所在集群则不传入该参数</p>
   */
  ClusterId?: number
  /**
   * <p>实例版本。目前支持当前支持&quot;2.4.1&quot;, &quot;2.4.2&quot;,&quot;2.8.1&quot;, &quot;3.2.3&quot;, &quot;3.9.2&quot;，默认取值&quot;2.4.1&quot;。&quot;2.4.1&quot; 与 &quot;2.4.2&quot; 属于同一个版本，传任意一个均可。</p>
   */
  KafkaVersion?: string
  /**
   * <p>实例类型。&quot;standard&quot;：标准版，&quot;profession&quot;：专业版。  (标准版仅国际站支持，国内站目前支持专业版)</p>
   */
  SpecificationsType?: string
  /**
   * <p>专业版实例磁盘类型，标准版实例不需要填写</p><p>枚举值：</p><ul><li>CLOUD_SSD： SSD云硬盘</li><li>CLOUD_PREMIUM： 高性能云硬盘</li></ul><p>默认值：CLOUD_PREMIUM</p>
   */
  DiskType?: string
  /**
   * <p>实例内网峰值带宽，默认值为40。单位 MB/s。标准版需传入当前实例规格所对应的峰值带宽。注意如果创建的实例为专业版实例，峰值带宽，分区数等参数配置需要满足专业版的计费规格，可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/11745</p>
   */
  BandWidth?: number
  /**
   * <p>实例硬盘大小，默认取值为500，步长设置为100。需要满足当前实例的计费规格，可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122562</p>
   */
  DiskSize?: number
  /**
   * <p>实例最大分区数量，需要满足当前实例的计费规格。默认值为800，步长为100。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122563</p>
   */
  Partition?: number
  /**
   * <p>实例最大 topic 数量，需要满足当前实例的计费规格。默认值为800，步长设置为100。</p>
   */
  TopicNum?: number
  /**
   * <p>实例所在的可用区。当创建多可用区实例时，该参数为创建的默认接入点所在子网的可用区 id。ZoneId、ZoneIds不能同时为空，可通过<a href="https://cloud.tencent.com/document/product/597/55246">DescribeCkafkaZone</a>接口获取。</p>
   */
  ZoneId?: number
  /**
   * <p>当前实例是否为多可用区实例。</p>
   */
  MultiZoneFlag?: boolean
  /**
   * <p>当实例为多可用区实例时，多可用区 id 列表。注意参数 ZoneId 对应的多可用区需要包含在该参数数组中。ZoneId、ZoneIds不能同时为空，可通过<a href="https://cloud.tencent.com/document/product/597/55246">DescribeCkafkaZone</a>接口获取。</p>
   */
  ZoneIds?: Array<number | bigint>
  /**
   * <p>购买实例数量。非必填，默认值为 1。当传入该参数时，会创建多个 instanceName 加后缀区分的实例</p>
   */
  InstanceNum?: number
  /**
   * <p>公网带宽大小，单位 Mbps。</p><p>单位：Mbps</p>
   */
  PublicNetworkMonthly?: number
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>弹性带宽开关 0不开启  1开启（0默认)</p>
   */
  ElasticBandwidthSwitch?: number
  /**
   * <p>自定义证书Id,仅当SpecificationsType为profession时生效,支持自定义证书能力</p><p>可通过<a href="https://cloud.tencent.com/document/product/400/41673">DescribeCertificateDetail</a>接口获取</p>
   */
  CustomSSLCertId?: string
  /**
   * <p>弹性存储开关</p><p>枚举值：</p><ul><li>0： 关闭</li><li>1： 开启</li></ul><p>默认值：0</p>
   */
  StoreQuantityType?: number
}

/**
 * 修改实例属性的配置对象
 */
export interface ModifyInstanceAttributesConfig {
  /**
   * <p>自动创建 true 表示开启，false 表示不开启</p>
   */
  AutoCreateTopicEnable?: boolean
  /**
   * <p>新创建主题的默认分区数,如果AutoCreateTopicEnable设置为true没有设置该值时，默认设置为3</p>
   */
  DefaultNumPartitions?: number
  /**
   * <p>新创建主题的默认副本数</p><p>如果AutoCreateTopicEnable设置为true时，该值必须大于0</p>
   */
  DefaultReplicationFactor?: number
}

/**
 * AuthorizeToken请求参数结构体
 */
export interface AuthorizeTokenRequest {
  /**
   * ckafka集群实例Id, 可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 用户
   */
  User: string
  /**
   * token串
   */
  Tokens: string
}

/**
 * RenewCkafkaInstance返回参数结构体
 */
export interface RenewCkafkaInstanceResponse {
  /**
   * <p>返回值</p>
   */
  Result?: RenewCkafkaInstanceResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePartition返回参数结构体
 */
export interface CreatePartitionResponse {
  /**
   * 返回的结果集
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MySQL类型入参
 */
export interface MySQLParam {
  /**
   * MySQL的数据库名称，"*"为全数据库
   */
  Database: string
  /**
   * MySQL的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"数据库名.数据表名"的格式进行填写，需要填入正则表达式时，格式为"数据库名\\.数据表名"
   */
  Table: string
  /**
   * 该MySQL在连接管理内的Id
   */
  Resource: string
  /**
   * 复制存量信息(schema_only不复制, initial全量)，默认值initial
   */
  SnapshotMode?: string
  /**
   * 存放MySQL的Ddl信息的Topic，为空则默认不存放
   */
  DdlTopic?: string
  /**
   * "TABLE" 表示读取项为 table，"QUERY" 表示读取项为 query
   */
  DataSourceMonitorMode?: string
  /**
   * 当 "DataMonitorMode"="TABLE" 时，传入需要读取的 Table；当 "DataMonitorMode"="QUERY" 时，传入需要读取的查询 sql 语句
   */
  DataSourceMonitorResource?: string
  /**
   * "TIMESTAMP" 表示增量列为时间戳类型，"INCREMENT" 表示增量列为自增 id 类型
   */
  DataSourceIncrementMode?: string
  /**
   * 传入需要监听的列名称
   */
  DataSourceIncrementColumn?: string
  /**
   * "HEAD" 表示复制存量 + 增量数据，"TAIL" 表示只复制增量数据
   */
  DataSourceStartFrom?: string
  /**
   * "INSERT" 表示使用 Insert 模式插入，"UPSERT" 表示使用 Upsert 模式插入
   */
  DataTargetInsertMode?: string
  /**
   * 当 "DataInsertMode"="UPSERT" 时，传入当前 upsert 时依赖的主键
   */
  DataTargetPrimaryKeyField?: string
  /**
   * 表与消息间的映射关系
   */
  DataTargetRecordMapping?: Array<RecordMapping>
  /**
   * 事件路由到特定主题的正则表达式，默认为(.*)
   */
  TopicRegex?: string
  /**
   * TopicRegex的引用组，指定$1、$2等
   */
  TopicReplacement?: string
  /**
   * 格式：库1.表1:字段1,字段2;库2.表2:字段2，表之间;（分号）隔开，字段之间,（逗号）隔开。不指定的表默认取表的主键
   */
  KeyColumns?: string
  /**
   * Mysql 是否抛弃解析失败的消息，默认为true
   */
  DropInvalidMessage?: boolean
  /**
   * 当设置成员参数DropInvalidMessageToCls设置为true时,DropInvalidMessage参数失效
   */
  DropCls?: DropCls
  /**
   * 输出格式，DEFAULT、CANAL_1、CANAL_2
   */
  OutputFormat?: string
  /**
   * 当Table输入的是前缀时，该项值为true，否则为false
   */
  IsTablePrefix?: boolean
  /**
   * 如果该值为all，则DDL数据以及DML数据也会写入到选中的topic；若该值为dml，则只有DML数据写入到选中的topic
   */
  IncludeContentChanges?: string
  /**
   * 如果该值为true，且MySQL中"binlog_rows_query_log_events"配置项的值为"ON"，则流入到topic的数据包含原SQL语句；若该值为false，流入到topic的数据不包含原SQL语句
   */
  IncludeQuery?: boolean
  /**
   * 如果该值为 true，则消息中会携带消息结构体对应的schema，如果该值为false则不会携带
   */
  RecordWithSchema?: boolean
  /**
   * 存放信令表的数据库名称
   */
  SignalDatabase?: string
  /**
   * 输入的table是否为正则表达式，如果该选项以及IsTablePrefix同时为true，该选项的判断优先级高于IsTablePrefix
   */
  IsTableRegular?: boolean
  /**
   * 信号表
注意：此字段可能返回 null，表示取不到有效值。
   */
  SignalTable?: string
  /**
   * datetime 类型字段转换为时间戳的时区
   */
  DateTimeZone?: string
  /**
   * 是否为自建集群
   */
  SelfBuilt?: boolean
}

/**
 * partition信息
 */
export interface Partitions {
  /**
   * 分区
   */
  Partition: number
  /**
   * partition 消费位移
   */
  Offset: number
}

/**
 * DescribeTopic返回参数结构体
 */
export interface DescribeTopicResponse {
  /**
   * <p>返回的结果</p>
   */
  Result?: TopicResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消费组返回结果实体
 */
export interface ConsumerGroupResponse {
  /**
   * 符合条件的消费组数量
   */
  TotalCount?: number
  /**
   * 主题列表
   */
  TopicList?: Array<ConsumerGroupTopic>
  /**
   * 消费分组List
   */
  GroupList?: Array<ConsumerGroup>
  /**
   * 所有分区数量
   */
  TotalPartition?: number
  /**
   * 监控的分区列表
   */
  PartitionListForMonitor?: Array<Partition>
  /**
   * 主题总数
   */
  TotalTopic?: number
  /**
   * 监控的主题列表
   */
  TopicListForMonitor?: Array<ConsumerGroupTopic>
  /**
   * 监控的组列表
   */
  GroupListForMonitor?: Array<Group>
}

/**
 * CreateTopicIpWhiteList返回参数结构体
 */
export interface CreateTopicIpWhiteListResponse {
  /**
   * 删除主题IP白名单结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据处理规则失败处理
 */
export interface FailureParam {
  /**
   * 类型，DLQ死信队列，IGNORE_ERROR保留，DROP丢弃
   */
  Type: string
  /**
   * Ckafka类型死信队列
   */
  KafkaParam?: KafkaParam
  /**
   * 重试间隔
   */
  RetryInterval?: number
  /**
   * 重试次数
   */
  MaxRetryAttempts?: number
  /**
   * DIP Topic类型死信队列
   */
  TopicParam?: TopicParam
  /**
   * 死信队列类型，CKAFKA，TOPIC
   */
  DlqType?: string
}

/**
 * CreateTopic请求参数结构体
 */
export interface CreateTopicRequest {
  /**
   * <p>实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>只能包含字母、数字、下划线、“-”、“.”</p>
   */
  TopicName: string
  /**
   * <p>Partition个数，大于0</p>
   */
  PartitionNum: number
  /**
   * <p>副本个数，不能多于 broker 数，最大为3</p>
   */
  ReplicaNum: number
  /**
   * <p>ip白名单开关, 1:打开  0:关闭，默认不打开</p>
   */
  EnableWhiteList?: number
  /**
   * <p>Ip白名单列表，配额限制，enableWhileList=1时必选</p>
   */
  IpWhiteList?: Array<string>
  /**
   * <p>清理日志策略，日志清理模式，默认为&quot;delete&quot;。&quot;delete&quot;：日志按保存时间删除，&quot;compact&quot;：日志按 key 压缩，&quot;compact, delete&quot;：日志按 key 压缩且会按保存时间删除。</p>
   */
  CleanUpPolicy?: string
  /**
   * <p>主题备注</p><p>入参限制：不超过 64 个字符</p>
   */
  Note?: string
  /**
   * <p>最小同步副本数</p><p>默认值：1</p><p>最小值为1</p>
   */
  MinInsyncReplicas?: number
  /**
   * <p>是否允许未同步的副本选为leader，0:不允许，1:允许，默认取实例维度的值</p>
   */
  UncleanLeaderElectionEnable?: number
  /**
   * <p>可选参数，消息保留时间</p><p>取值范围：[60000, 7776000000]</p><p>单位：毫秒</p><p>默认值：7200000</p>
   */
  RetentionMs?: number
  /**
   * <p>Segment分片滚动的时长</p><p>单位：毫秒</p><p>默认值：86400000</p><p>最小值为86400000ms（1天）</p>
   */
  SegmentMs?: number
  /**
   * <p>主题消息最大值，单位为 Byte，最小值1024Bytes(即1KB)，最大值为12582912Bytes（即12MB）</p>
   */
  MaxMessageBytes?: number
  /**
   * <p>预设ACL规则, 1:打开  0:关闭，默认不打开</p>
   */
  EnableAclRule?: number
  /**
   * <p>预设ACL规则的名称</p>
   */
  AclRuleName?: string
  /**
   * <p>可选, 保留文件大小. 默认为-1,单位Byte, 当前最小值为1073741824。</p><p>取值范围：[1073741824, 1099511627776]</p><p>单位：字节</p><p>特殊值：-1表示无限制</p>
   */
  RetentionBytes?: number
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>消息保存的时间类型:CreateTime/LogAppendTime</p>
   */
  LogMsgTimestampType?: string
}

/**
 * DeleteAcl返回参数结构体
 */
export interface DeleteAclResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 动态消息保留时间配置
 */
export interface DynamicRetentionTime {
  /**
   * 动态消息保留时间配置开关（0: 关闭，1: 开启）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: number
  /**
   * 磁盘配额百分比触发条件，即消息达到此值触发消息保留时间变更事件
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskQuotaPercentage?: number
  /**
   * 每次向前调整消息保留时间百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  StepForwardPercentage?: number
  /**
   * 保底时长，单位分钟
注意：此字段可能返回 null，表示取不到有效值。
   */
  BottomRetention?: number
}

/**
 * 实例详情返回结果
 */
export interface InstanceDetailResponse {
  /**
   * 符合条件的实例总数
   */
  TotalCount?: number
  /**
   * 符合条件的实例详情列表
   */
  InstanceList?: Array<InstanceDetail>
}

/**
 * DescribeDatahubGroupOffsets返回参数结构体
 */
export interface DescribeDatahubGroupOffsetsResponse {
  /**
   * 返回的结果对象
   */
  Result?: GroupOffsetResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 公网带宽参数
 */
export interface InquiryPublicNetworkParam {
  /**
   * 公网计费模式: BANDWIDTH_PREPAID(包年包月), BANDWIDTH_POSTPAID_BY_HOUR(带宽按小时计费)
   */
  PublicNetworkChargeType?: string
  /**
   * 公网带宽, 单位MB 取值需是0，或是3的倍数
   */
  PublicNetworkMonthly?: number
}

/**
 * DeleteConnectResource返回参数结构体
 */
export interface DeleteConnectResourceResponse {
  /**
   * <p>连接源的Id</p>
   */
  Result?: ConnectResourceResourceIdResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * RestartDatahubTask返回参数结构体
 */
export interface RestartDatahubTaskResponse {
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: DatahubTaskIdRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMetaAndDataSyncDatahubTask请求参数结构体
 */
export interface CreateMetaAndDataSyncDatahubTaskRequest {
  /**
   * <p>任务名称</p><p>64字符内</p>
   */
  TaskName: string
  /**
   * <p>同步源连接</p><p>参数格式：resource-test</p>
   */
  SourceResourceId: string
  /**
   * <p>同步目标连接</p><p>参数格式：resource-test</p>
   */
  TargetResourceId: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>Offset类型，最开始位置earliest，最新位置latest，时间点位置timestamp</p><p>枚举值：</p><ul><li>earliest： 最开始位置</li><li>latest： 最新位置</li><li>timestamp： 时间点位置</li></ul>
   */
  OffsetType?: string
  /**
   * <p>正则匹配Topic列表</p><p>与TopicList参数二选一</p>
   */
  TopicRegularExpression?: string
  /**
   * <p>多选topic列表</p><p>与TopicRegularExpression参数二选一</p>
   */
  TopicList?: Array<string>
  /**
   * <p>Topic 前缀</p>
   */
  Prefix?: string
  /**
   * <p>Topic前缀分隔符</p><p>仅支持 &quot;.&quot; / &quot;-&quot; / &quot;_&quot;</p>
   */
  Separator?: string
  /**
   * <p>连接器任务描述</p><p>128字符内</p>
   */
  Description?: string
}

/**
 * 批量发送消息内容
 */
export interface BatchContent {
  /**
   * 发送的消息体
   */
  Body: string
  /**
   * 发送消息的键名
   */
  Key?: string
}

/**
 * Scf类型入参
 */
export interface ScfParam {
  /**
   * SCF云函数函数名
   */
  FunctionName: string
  /**
   * SCF云函数命名空间, 默认为default
   */
  Namespace?: string
  /**
   * SCF云函数版本及别名, 默认为$DEFAULT
   */
  Qualifier?: string
  /**
   * 每批最大发送消息数, 默认为1000
   */
  BatchSize?: number
  /**
   * SCF调用失败后重试次数, 默认为5
   */
  MaxRetries?: number
}

/**
 * DescribeTopic请求参数结构体
 */
export interface DescribeTopicRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>过滤条件，按照 topicName 过滤，支持模糊查询</p>
   */
  SearchWord?: string
  /**
   * <p>偏移量，不填默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，不填则默认为20，最大值为50</p>
   */
  Limit?: number
  /**
   * <p>Acl预设策略名称</p>
   */
  AclRuleName?: string
}

/**
 * IsolatedInstancePre请求参数结构体
 */
export interface IsolatedInstancePreRequest {
  /**
   * ckafka集群实例Id
   */
  InstanceId: string
}

/**
 * PostgreSQL修改连接源参数
 */
export interface PostgreSQLModifyConnectParam {
  /**
   * PostgreSQL连接源的实例资源【不支持修改】
   */
  Resource: string
  /**
   * PostgreSQL的连接port【不支持修改】
   */
  Port?: number
  /**
   * PostgreSQL连接源的实例vip【不支持修改】
   */
  ServiceVip?: string
  /**
   * PostgreSQL连接源的vpcId【不支持修改】
   */
  UniqVpcId?: string
  /**
   * PostgreSQL连接源的用户名
   */
  UserName?: string
  /**
   * PostgreSQL连接源的密码
   */
  Password?: string
  /**
   * 当type为TDSQL_C_POSTGRESQL时，该参数才有值【不支持修改】
   */
  ClusterId?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
  /**
   * 是否为自建集群
   */
  SelfBuilt?: boolean
}

/**
 * ModifyAclRule请求参数结构体
 */
export interface ModifyAclRuleRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>ACL规则名</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/89217">DescribeAclRule</a></p>
   */
  RuleName: string
  /**
   * <p>修改预设规则时传入,是否应用到新增的Topic</p><p>枚举值：</p><ul><li>0： 不允许应用到新增的topic</li><li>1： 允许应用到新增的topic</li></ul><p>默认值：0</p>
   */
  IsApplied?: number
}

/**
 * 组实体
 */
export interface Group {
  /**
   * 消费分组名称
   */
  GroupName?: string
}

/**
 * Prometheus 监控返回
 */
export interface PrometheusResult {
  /**
   * 返回的code，0为正常，非0为错误
   */
  ReturnCode?: string
  /**
   * 成功消息
   */
  ReturnMessage?: string
  /**
   * 操作型返回的Data数据,可能有flowId等
   */
  Data?: OperateResponseData
}

/**
 * ModifyRoutineMaintenanceTask请求参数结构体
 */
export interface ModifyRoutineMaintenanceTaskRequest {
  /**
   * ckafka集群实例id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 自动化运维类别, 类别如下: QUOTA、ANALYSIS、RE_BALANCE、ELASTIC_BANDWIDTH
   */
  MaintenanceType: string
  /**
   * INSTANCE_STORAGE_CAPACITY(磁盘自动扩容)/MESSAGE_RETENTION_PERIOD(磁盘动态消息保留策略)
   */
  MaintenanceSubtype: string
  /**
   * 主题名
   */
  TopicName?: string
  /**
   * 任务触发阈值
   */
  ConfigureThreshold?: number
  /**
   * 任务调整步长
   */
  ConfigureStepSize?: number
  /**
   * 任务调整上限
   */
  ConfigureLimit?: number
  /**
   * 任务预期触发时间，存储从当日 0AM 开始偏移的秒数
   */
  PlannedTime?: number
  /**
   * 任务额外信息
   */
  ExtraConfig?: string
  /**
   * 任务状态,0 开启,1 关闭
   */
  Status?: number
  /**
   * 执行week day
   */
  Week?: string
}

/**
 * 实例对象
 */
export interface Instance {
  /**
   * ckafka集群实例Id
   */
  InstanceId?: string
  /**
   * ckafka集群实例Name
   */
  InstanceName?: string
  /**
   * 实例的状态。0: 创建中，1: 运行中，2: 删除中,  3: 已删除,  5: 隔离中,  7: 升级中,  -1: 创建失败
   */
  Status?: number
  /**
   * 是否开源实例。开源：true，不开源：false
   */
  IfCommunity?: boolean
}

/**
 * DescribeInstanceAttributes返回参数结构体
 */
export interface DescribeInstanceAttributesResponse {
  /**
   * 实例属性返回结果对象。
   */
  Result?: InstanceAttributesResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 主题详情返回实体
 */
export interface TopicDetailResponse {
  /**
   * 返回的主题详情列表
   */
  TopicList?: Array<TopicDetail>
  /**
   * 符合条件的所有主题详情数量
   */
  TotalCount?: number
}

/**
 * MariaDB连接源参数
 */
export interface MariaDBModifyConnectParam {
  /**
   * MariaDB连接源的实例资源【不支持修改】
   */
  Resource: string
  /**
   * MariaDB的连接port【不支持修改】
   */
  Port?: number
  /**
   * MariaDB连接源的实例vip【不支持修改】
   */
  ServiceVip?: string
  /**
   * MariaDB连接源的vpcId【不支持修改】
   */
  UniqVpcId?: string
  /**
   * MariaDB连接源的用户名
   */
  UserName?: string
  /**
   * MariaDB连接源的密码
   */
  Password?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
}

/**
 * DisassociateRoutesSecurityGroup请求参数结构体
 */
export interface DisassociateRoutesSecurityGroupRequest {
  /**
   * 解绑路由的列表
   */
  InstanceRoutes: Array<InstanceRoute>
  /**
   * 安全组id
   */
  SecurityGroupId: string
}

/**
 * CreateTopic返回参数结构体
 */
export interface CreateTopicResponse {
  /**
   * <p>返回创建结果</p>
   */
  Result?: CreateTopicResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Kafka连接源参数
 */
export interface KafkaConnectParam {
  /**
   * <p>Kafka连接源的实例资源, 非自建时必填，NetworkType=VPC时传clb实例id</p>
   */
  Resource?: string
  /**
   * <p>是否为自建集群</p>
   */
  SelfBuilt?: boolean
  /**
   * <p>是否更新到关联的Dip任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsUpdate?: boolean
  /**
   * <p>Kafka连接的broker地址, NetworkType=PUBLIC公网时必填</p>
   */
  BrokerAddress?: string
  /**
   * <p>CKafka连接源的实例资源地域, 跨地域时必填</p>
   */
  Region?: string
  /**
   * <p>网络类型：PUBLIC公网；VPC</p>
   */
  NetworkType?: string
  /**
   * <p>vpcId，NetworkType=VPC时必传</p>
   */
  UniqVpcId?: string
  /**
   * <p>vip，NetworkType=VPC时必传</p>
   */
  ServiceVip?: string
  /**
   * <p>端口，NetworkType=VPC时必传</p>
   */
  Port?: number
  /**
   * <p>跨云同步下需要客户传递唯一Id标志一组资源</p>
   */
  CrossNetResourceUniqueId?: string
  /**
   * <p>跨云子网ID</p>
   */
  CrossNetVpcSubNetId?: string
  /**
   * <p>用户输入原始broker接入点地址</p>
   */
  OriginalBrokerAddresses?: string
}

/**
 * Datahub任务信息
 */
export interface DatahubTaskInfo {
  /**
   * <p>任务Id</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务类型，SOURCE数据接入，SINK数据流出</p>
   */
  TaskType?: string
  /**
   * <p>状态，-1创建失败，0创建中，1运行中，2删除中，3已删除，4删除失败，5暂停中，6已暂停，7暂停失败，8恢复中，9恢复失败</p>
   */
  Status?: number
  /**
   * <p>数据源</p>
   */
  SourceResource?: DatahubResource
  /**
   * <p>数据目标</p>
   */
  TargetResource?: DatahubResource
  /**
   * <p>任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>异常信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>创建进度百分比</p>
   */
  TaskProgress?: number
  /**
   * <p>任务当前处于的步骤</p>
   */
  TaskCurrentStep?: string
  /**
   * <p>Datahub转储Id</p>
   */
  DatahubId?: string
  /**
   * <p>步骤列表</p>
   */
  StepList?: Array<string>
  /**
   * <p>任务描述信息</p>
   */
  Description?: string
  /**
   * <p>任务并发数</p><p>默认值：1</p>
   */
  TaskMax?: number
  /**
   * <p>任务同步限流值,单位MB/s</p><p>默认值：20MB/s</p>
   */
  SyncThrottleLimit?: number
  /**
   * <p>任务是否自动扩容标识</p><p>枚举值：</p><ul><li>true： 自动扩容</li><li>false： 手动扩容</li></ul><p>默认值：true</p>
   */
  AutoExpandFlag?: boolean
  /**
   * <p>不影响任务执行的警告信息</p>
   */
  WarnMessage?: string
}

/**
 * UpgradeBrokerVersion返回参数结构体
 */
export interface UpgradeBrokerVersionResponse {
  /**
   * <p>升配结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConsumerGroup返回参数结构体
 */
export interface DescribeConsumerGroupResponse {
  /**
   * 返回的消费分组信息
   */
  Result?: ConsumerGroupResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建后付费接口返回的 Data 数据结构
 */
export interface CreateInstancePostData {
  /**
   * <p>CreateInstancePre返回固定为0，不能作为CheckTaskStatus的查询条件。只是为了保证和后台数据结构对齐。</p>
   */
  FlowId?: number
  /**
   * <p>订单号列表</p>
   */
  DealNames?: Array<string>
  /**
   * <p>ckafka集群实例Id，当购买多个实例时，默认返回购买的第一个实例 id</p>
   */
  InstanceId?: string
  /**
   * <p>订单和购买实例对应映射列表</p>
   */
  DealNameInstanceIdMapping?: Array<DealInstanceDTO>
  /**
   * <p>CAM鉴权返回的eventId</p>
   */
  EventId?: string
}

/**
 * 变配类型查询出参
 */
export interface DescModifyType {
  /**
   * <p>变配类型</p>
   */
  ModifyType?: number
  /**
   * <p>是否迁移标志</p>
   */
  MigrateFlag?: boolean
}

/**
 * 实例公网路由IP白名单返回结果对象
 */
export interface ExternalAccessInfoWrapper {
  /**
   * <p>IP白名单放通规则数</p>
   */
  TotalCount?: number
  /**
   * <p>IP白名单</p>
   */
  IpWhitelist?: Array<IpWhitelistDTO>
}

/**
 * 实例属性返回结果对象
 */
export interface InstanceAttributesResponse {
  /**
   * <p>ckafka集群实例Id</p>
   */
  InstanceId?: string
  /**
   * <p>ckafka集群实例Name</p>
   */
  InstanceName?: string
  /**
   * <p>接入点 VIP 列表信息</p>
   */
  VipList?: Array<VipEntity>
  /**
   * <p>虚拟IP</p>
   */
  Vip?: string
  /**
   * <p>虚拟端口</p>
   */
  Vport?: string
  /**
   * <p>实例的状态。0: 创建中，1: 运行中，2: 删除中,  3: 已删除,  5: 隔离中,  7: 升级中,  -1: 创建失败</p>
   */
  Status?: number
  /**
   * <p>实例带宽，单位：Mbps</p>
   */
  Bandwidth?: number
  /**
   * <p>实例的存储大小，单位：GB</p>
   */
  DiskSize?: number
  /**
   * <p>可用区</p>
   */
  ZoneId?: number
  /**
   * <p>VPC 的 ID，为空表示是基础网络</p>
   */
  VpcId?: string
  /**
   * <p>子网 ID， 为空表示基础网络</p>
   */
  SubnetId?: string
  /**
   * <p>实例健康状态， 1：健康，2：告警，3：异常</p>
   */
  Healthy?: number
  /**
   * <p>实例健康信息，当前会展示磁盘利用率，最大长度为256</p>
   */
  HealthyMessage?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: number
  /**
   * <p>消息保存时间,单位为分钟</p>
   */
  MsgRetentionTime?: number
  /**
   * <p>自动创建 Topic 配置， 若该字段为空，则表示未开启自动创建</p>
   */
  Config?: InstanceConfigDO
  /**
   * <p>剩余创建分区数</p>
   */
  RemainderPartitions?: number
  /**
   * <p>剩余创建主题数</p>
   */
  RemainderTopics?: number
  /**
   * <p>当前创建分区数</p>
   */
  CreatedPartitions?: number
  /**
   * <p>当前创建主题数</p>
   */
  CreatedTopics?: number
  /**
   * <p>标签数组</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>过期时间</p>
   */
  ExpireTime?: number
  /**
   * <p>可用区列表</p>
   */
  ZoneIds?: Array<number | bigint>
  /**
   * <p>ckafka集群实例版本</p>
   */
  Version?: string
  /**
   * <p>最大分组数</p>
   */
  MaxGroupNum?: number
  /**
   * <p>售卖类型,0:标准版,1:专业版</p>
   */
  Cvm?: number
  /**
   * <p>实例类型</p><p>枚举值：</p><ul><li>profession： 专业版</li><li>premium： 高级版</li><li>serverless： serverless版</li><li>其他： 标准版（如:standards2/standard，该版本已停售）</li></ul>
   */
  InstanceType?: string
  /**
   * <p>表示该实例支持的特性。FEATURE_SUBNET_ACL:表示acl策略支持设置子网。</p>
   */
  Features?: Array<string>
  /**
   * <p>动态消息保留策略</p>
   */
  RetentionTimeConfig?: DynamicRetentionTime
  /**
   * <p>最大连接数</p>
   */
  MaxConnection?: number
  /**
   * <p>公网带宽</p>
   */
  PublicNetwork?: number
  /**
   * <p>该字段已废弃,无实际含义</p>
   */
  DeleteRouteTimestamp?: string
  /**
   * <p>剩余创建分区数</p>
   */
  RemainingPartitions?: number
  /**
   * <p>剩余创建主题数</p>
   */
  RemainingTopics?: number
  /**
   * <p>动态硬盘扩容策略</p>
   */
  DynamicDiskConfig?: DynamicDiskConfig
  /**
   * <p>系统维护时间</p>
   */
  SystemMaintenanceTime?: string
  /**
   * <p>实例级别消息最大大小</p>
   */
  MaxMessageByte?: number
  /**
   * <p>实例计费类型  POSTPAID_BY_HOUR 按小时付费; PREPAID 包年包月</p>
   */
  InstanceChargeType?: string
  /**
   * <p>是否开启弹性带宽白名单<br>1:已开启弹性带宽白名单;<br>0:未开启弹性带宽白名单;</p>
   */
  ElasticBandwidthSwitch?: number
  /**
   * <p>弹性带宽开通状态<br>1:未开启弹性带宽;<br>16: 开启弹性带宽中;<br>32:开启弹性带宽成功;<br>33:关闭弹性带宽中;<br>34:关闭弹性带宽成功;<br>64:开启弹性带宽失败;<br>65:关闭弹性带宽失败;</p>
   */
  ElasticBandwidthOpenStatus?: number
  /**
   * <p>集群类型<br>CLOUD_IDC IDC集群<br>CLOUD_CVM_SHARE CVM共享集群<br>CLOUD_CVM_YUNTI 云梯CVM集群<br>CLOUD_CVM    CVM集群<br>CLOUD_CDC CDC集群<br>CLOUD_EKS_TSE EKS集群</p>
   */
  ClusterType?: string
  /**
   * <p>免费分区数量</p>
   */
  FreePartitionNumber?: number
  /**
   * <p>弹性带宽上浮值</p>
   */
  ElasticFloatBandwidth?: number
  /**
   * <p>ssl自定义证书id  仅自定义证书实例集群返回</p>
   */
  CustomCertId?: string
  /**
   * <p>集群topic默认 unclean.leader.election.enable配置: 1 开启 0 关闭</p>
   */
  UncleanLeaderElectionEnable?: number
  /**
   * <p>实例删除保护开关: 1 开启 0 关闭</p>
   */
  DeleteProtectionEnable?: number
  /**
   * <p>实例级别消息保留大小</p><p>单位：bytes</p><p>默认值：-1</p>
   */
  RetentionBytes?: number
  /**
   * <p>事务ID最大空闲时间，超时未提交的事务将被标记为过期</p><p>单位：ms</p>
   */
  TransactionalIdExpirationMs?: number
}

/**
 * DescribeDatahubTopics返回参数结构体
 */
export interface DescribeDatahubTopicsResponse {
  /**
   * <p>主题列表</p>
   */
  Result?: DescribeDatahubTopicsResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Topic配置
 */
export interface TopicParam {
  /**
   * <p>单独售卖Topic的Topic名称</p>
   */
  Resource: string
  /**
   * <p>Offset类型，最开始位置earliest，最新位置latest，时间点位置timestamp</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OffsetType?: string
  /**
   * <p>Offset类型为timestamp时必传，传时间戳，精确到秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: number
  /**
   * <p>Topic的TopicId【出参】</p>
   */
  TopicId?: string
  /**
   * <p>写入Topic时是否进行压缩，不开启填&quot;none&quot;，开启的话，可选择&quot;gzip&quot;, &quot;snappy&quot;, &quot;lz4&quot;中的一个进行填写。</p>
   */
  CompressionType?: string
  /**
   * <p>使用的Topic是否需要自动创建（目前只支持SOURCE流入任务）</p>
   */
  UseAutoCreateTopic?: boolean
  /**
   * <p>源topic消息1条扩增成msgMultiple条写入目标topic(该参数目前只有ckafka流入ckafka适用)</p>
   */
  MsgMultiple?: number
}

/**
 * Ckafka配置
 */
export interface KafkaParam {
  /**
   * <p>是否为自建集群</p>
   */
  SelfBuilt: boolean
  /**
   * <p>ckafka集群实例Id</p>
   */
  Resource: string
  /**
   * <p>主题名，多个以“,”分隔</p>
   */
  Topic?: string
  /**
   * <p>Offset类型，最开始位置earliest，最新位置latest，时间点位置timestamp</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  OffsetType?: string
  /**
   * <p>Offset类型为timestamp时必传，传时间戳，精确到秒</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  StartTime?: number
  /**
   * <p>实例资源名称</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ResourceName?: string
  /**
   * <p>可用区</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ZoneId?: number
  /**
   * <p>主题Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopicId?: string
  /**
   * <p>Topic的分区数</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionNum?: number
  /**
   * <p>启用容错实例/开启死信队列</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EnableToleration?: boolean
  /**
   * <p>Qps 限制</p>
   */
  QpsLimit?: number
  /**
   * <p>Table到Topic的路由，「分发到多个topic」开关打开时必传</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TableMappings?: Array<TableMapping>
  /**
   * <p>「分发到多个topic」开关，默认为false</p>
   */
  UseTableMapping?: boolean
  /**
   * <p>使用的Topic是否需要自动创建（目前只支持SOURCE流入任务，如果不使用分发到多个topic，需要在Topic字段填写需要自动创建的topic名）</p>
   */
  UseAutoCreateTopic?: boolean
  /**
   * <p>写入Topic时是否进行压缩，不开启填&quot;none&quot;，开启的话，填写&quot;open&quot;。</p>
   */
  CompressionType?: string
  /**
   * <p>源topic消息1条扩增成msgMultiple条写入目标topic(该参数目前只有ckafka流入ckafka适用)</p>
   */
  MsgMultiple?: number
  /**
   * <p>数据同步专用参数, 正常数据处理可为空, 实例级别同步: 仅同步元数据填写&quot;META_SYNC_INSTANCE_TYPE&quot;, 同步元数据及全部topic内消息的填写&quot;META_AND_DATA_SYNC_INSTANCE_TYPE&quot;; topic级别同步: 选中的源和目标topic中的消息(需要目标实例也包含该topic)填写&quot;DATA_SYNC_TYPE&quot;</p>
   */
  ConnectorSyncType?: string
  /**
   * <p>数据同步专用参数, 当通过时,希望下游的消息写入分区与上游的一致,则填true,但下游分区小于上游时,会报错; 不需要一致则为false, 默认为false</p>
   */
  KeepPartition?: boolean
  /**
   * <p>正则匹配Topic列表</p>
   */
  TopicRegularExpression?: string
  /**
   * <p>Topic 前缀</p>
   */
  Prefix?: string
  /**
   * <p>Topic前缀分隔符</p>
   */
  Separator?: string
  /**
   * <p>多选topic列表</p>
   */
  TopicList?: Array<string>
}

/**
 * Connection信息
 */
export interface Connection {
  /**
   * 主题名
   */
  TopicName?: string
  /**
   * 消费组ID
   */
  GroupId?: string
  /**
   * 主题Id
   */
  TopicId?: string
}

/**
 * BatchCreateAcl返回参数结构体
 */
export interface BatchCreateAclResponse {
  /**
   * 状态码：0-修改成功，否则修改失败
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyAccessPolicy返回参数结构体
 */
export interface ModifyAccessPolicyResponse {
  /**
   * <p>修改公网IP白名单结果</p>
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例公网路由IP白名单列表对象
 */
export interface IpWhitelistDTO {
  /**
   * <p>放通IP或网段</p>
   */
  CidrBlock?: string
  /**
   * <p>描述</p>
   */
  PolicyDescription?: string
}

/**
 * DeleteRoute请求参数结构体
 */
export interface DeleteRouteRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 路由id,可通过[DescribeRoute](https://cloud.tencent.com/document/product/597/45484)接口获取
   */
  RouteId: number
  /**
   * 调用方appId
   */
  CallerAppid?: number
  /**
   * 设置定时删除路由时间,仅类型为公网路由支持定时删除,可选择未来的24小时的任意时间
   */
  DeleteRouteTime?: string
}

/**
 * MongoDB连接源参数
 */
export interface MongoDBConnectParam {
  /**
   * MongoDB的连接port
   */
  Port: number
  /**
   * MongoDB连接源的用户名
   */
  UserName: string
  /**
   * MongoDB连接源的密码
   */
  Password: string
  /**
   * MongoDB连接源的实例资源
   */
  Resource: string
  /**
   * MongoDB连接源是否为自建集群
   */
  SelfBuilt: boolean
  /**
   * MongoDB连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * MongoDB连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
}

/**
 * 数据处理ROW输出格式配置
 */
export interface RowParam {
  /**
   * 行内容，KEY_VALUE，VALUE
   */
  RowContent: string
  /**
   * key和value间的分隔符
   */
  KeyValueDelimiter?: string
  /**
   * 元素建的分隔符
   */
  EntryDelimiter?: string
}

/**
 * 数据处理——Value处理参数——转换时间格式参数
 */
export interface DateParam {
  /**
   * 时间格式
   */
  Format?: string
  /**
   * 输入类型，string，unix时间戳，默认string
   */
  TargetType?: string
  /**
   * 时区，默认GMT+8
   */
  TimeZone?: string
}

/**
 * 实例缩容应答
 */
export interface ScalingDownResp {
  /**
   * 订单号列表
   */
  DealNames?: Array<string>
}

/**
 * 建立私有连接的参数
 */
export interface PrivateLinkParam {
  /**
   * 客户实例的vip
   */
  ServiceVip: string
  /**
   * 客户实例的vpcId
   */
  UniqVpcId: string
}

/**
 * DescribeGroupInfo返回参数结构体
 */
export interface DescribeGroupInfoResponse {
  /**
   * 返回的结果
   */
  Result?: Array<GroupInfoResponse>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建主题返回
 */
export interface CreateTopicResp {
  /**
   * 主题Id
   */
  TopicId?: string
}

/**
 * 任务状态返回对象
 */
export interface TaskStatusResponse {
  /**
   * 任务状态:
0 成功
1 失败
2 进行中
   */
  Status?: number
  /**
   * 输出信息
   */
  Output?: string
}

/**
 * DescribeGroup返回实体
 */
export interface DescribeGroup {
  /**
   * <p>消费分组名称</p>
   */
  Group?: string
  /**
   * <p>该 group 使用的协议。</p>
   */
  Protocol?: string
}

/**
 * 安全组路由操作结果返回值
 */
export interface SecurityGroupRouteOperateResp {
  /**
   * 操作返回的code，0为正常，非0为错误
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReturnCode?: string
  /**
   * 操作返回的信息
注意：此字段可能返回 null，表示取不到有效值。
   */
  ReturnMessage?: string
}

/**
 * DescribeTopicDetail请求参数结构体
 */
export interface DescribeTopicDetailRequest {
  /**
   * <p>ckafka集群实例Id，可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>（过滤条件）按照topicName过滤，支持模糊查询</p>
   */
  SearchWord?: string
  /**
   * <p>偏移量，不填默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，不填则默认 20，取值要大于0</p>
   */
  Limit?: number
  /**
   * <p>Acl预设策略名称</p>
   */
  AclRuleName?: string
  /**
   * <p>根据特定的属性排序(目前支持PartitionNum/CreateTime)，默认值为CreateTime。</p><p>该参数为空时，默认按CreateTime倒序排序</p>
   */
  OrderBy?: string
  /**
   * <p>0-顺序、1-倒序，默认值为0。</p>
   */
  OrderType?: number
  /**
   * <p>目前支持 ReplicaNum （副本数）筛选</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>搜索topic时是否忽略大小写敏感</p>
   */
  SearchWordIgnoreCaseFlag?: boolean
}

/**
 * DescribeGroupOffsets返回参数结构体
 */
export interface DescribeGroupOffsetsResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: GroupOffsetResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消息记录
 */
export interface ConsumerRecord {
  /**
   * 主题名
   */
  Topic?: string
  /**
   * 分区id
   */
  Partition?: number
  /**
   * 位点
   */
  Offset?: number
  /**
   * 消息key
注意：此字段可能返回 null，表示取不到有效值。
   */
  Key?: string
  /**
   * 消息value
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: string
  /**
   * 消息时间戳
   */
  Timestamp?: number
  /**
   * 消息headers
注意：此字段可能返回 null，表示取不到有效值。
   */
  Headers?: string
}

/**
 * DeleteGroup返回参数结构体
 */
export interface DeleteGroupResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateToken返回参数结构体
 */
export interface CreateTokenResponse {
  /**
   * token串
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGroupOffsets请求参数结构体
 */
export interface DescribeGroupOffsetsRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>Kafka 消费分组</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40840">DescribeGroup</a></p>
   */
  Group: string
  /**
   * <p>group 订阅的主题名称数组，如果没有该数组，则表示指定的 group 下所有 topic 信息</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40847">DescribeTopic</a></p>
   */
  Topics?: Array<string>
  /**
   * <p>模糊匹配 topicName</p>
   */
  SearchWord?: string
  /**
   * <p>本次查询的偏移位置，默认为0</p>
   */
  Offset?: number
  /**
   * <p>本次返回结果的最大个数，默认为50，最大值为50</p>
   */
  Limit?: number
}

/**
 * Datahub Topic详情
 */
export interface DescribeDatahubTopicResp {
  /**
   * 名称
   */
  Name?: string
  /**
   * Topic名称
   */
  TopicName?: string
  /**
   * Topic Id
   */
  TopicId?: string
  /**
   * 分区数
   */
  PartitionNum?: number
  /**
   * 过期时间，单位ms
   */
  RetentionMs?: number
  /**
   * 备注
   */
  Note?: string
  /**
   * 用户名
   */
  UserName?: string
  /**
   * 密码
   */
  Password?: string
  /**
   * 状态，1使用中，2删除中
   */
  Status?: number
  /**
   * 服务路由地址
   */
  Address?: string
}

/**
 * 实例详情
 */
export interface InstanceDetail {
  /**
   * <p>ckafka集群实例Id</p>
   */
  InstanceId?: string
  /**
   * <p>ckafka集群实例名称</p>
   */
  InstanceName?: string
  /**
   * <p>访问实例的vip 信息</p>
   */
  Vip?: string
  /**
   * <p>访问实例的端口信息</p>
   */
  Vport?: string
  /**
   * <p>虚拟IP列表</p>
   */
  VipList?: Array<VipEntity>
  /**
   * <p>实例的状态。0: 创建中，1: 运行中，2: 删除中,  3: 已删除,  5: 隔离中,  7: 升级中,  -1: 创建失败</p>
   */
  Status?: number
  /**
   * <p>实例带宽，单位Mbps</p>
   */
  Bandwidth?: number
  /**
   * <p>ckafka集群实例磁盘大小，单位G</p>
   */
  DiskSize?: number
  /**
   * <p>可用区域ID</p>
   */
  ZoneId?: number
  /**
   * <p>vpcId，如果为空，说明是基础网络</p>
   */
  VpcId?: string
  /**
   * <p>子网id</p>
   */
  SubnetId?: string
  /**
   * <p>实例是否续费，int  枚举值：1表示自动续费，2表示明确不自动续费</p>
   */
  RenewFlag?: number
  /**
   * <p>实例状态 int：1表示健康，2表示告警，3 表示实例状态异常</p>
   */
  Healthy?: number
  /**
   * <p>实例状态信息</p>
   */
  HealthyMessage?: string
  /**
   * <p>实例创建时间</p>
   */
  CreateTime?: number
  /**
   * <p>实例过期时间</p>
   */
  ExpireTime?: number
  /**
   * <p>是否为内部客户。值为1 表示内部客户</p>
   */
  IsInternal?: number
  /**
   * <p>Topic个数</p>
   */
  TopicNum?: number
  /**
   * <p>标识tag</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>kafka版本信息</p>
   */
  Version?: string
  /**
   * <p>跨可用区</p>
   */
  ZoneIds?: Array<number | bigint>
  /**
   * <p>ckafka售卖类型</p>
   */
  Cvm?: number
  /**
   * <p>ckafka集群实例类型</p>
   */
  InstanceType?: string
  /**
   * <p>ckafka集群实例磁盘类型</p>
   */
  DiskType?: string
  /**
   * <p>当前规格最大Topic数</p>
   */
  MaxTopicNumber?: number
  /**
   * <p>当前规格最大Partition数</p>
   */
  MaxPartitionNumber?: number
  /**
   * <p>计划升级配置时间</p>
   */
  RebalanceTime?: string
  /**
   * <p>实例当前partition数量</p>
   */
  PartitionNumber?: number
  /**
   * <p>ckafka集群实例公网带宽类型</p>
   */
  PublicNetworkChargeType?: string
  /**
   * <p>公网带宽 最小3Mbps  最大999Mbps 仅专业版支持填写</p>
   */
  PublicNetwork?: number
  /**
   * <p>ckafka集群实例底层集群类型</p>
   */
  ClusterType?: string
  /**
   * <p>实例功能列表</p>
   */
  Features?: Array<string>
  /**
   * <p>实例级别消息保留大小</p><p>单位：byte</p><p>默认值：-1</p><p>实例级别消息保留大小</p>
   */
  RetentionBytes?: number
}

/**
 * 限流规则列表返回
 */
export interface ThrottleRuleResult {
  /**
   * 总数量
   */
  TotalCount?: number
  /**
   * 规则列表
   */
  ThrottleRuleList?: Array<ThrottleRuleDetail>
}

/**
 * 实例 / topic 维度限流策略
 */
export interface InstanceQuotaConfigResp {
  /**
   * 生产限流大小，单位 MB/s
注意：此字段可能返回 null，表示取不到有效值。
   */
  QuotaProducerByteRate: number
  /**
   * 消费限流大小，单位 MB/s
注意：此字段可能返回 null，表示取不到有效值。
   */
  QuotaConsumerByteRate: number
}

/**
 * DescribeTopicDetail返回参数结构体
 */
export interface DescribeTopicDetailResponse {
  /**
   * <p>返回的主题详情实体</p>
   */
  Result?: TopicDetailResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 安全组路由信息返回结果
 */
export interface SecurityGroupRouteResp {
  /**
   * 符合条件的安全组路由信息总数
   */
  TotalCount?: number
  /**
   * 符合条件的安全组路由信息列表
   */
  SecurityGroupRoutes?: Array<SecurityGroupRoute>
}

/**
 * 最新版本信息列表
 */
export interface LatestBrokerVersion {
  /**
   * ckafka集群实例版本
   */
  KafkaVersion?: string
  /**
   * broker版本号
   */
  BrokerVersion?: string
}

/**
 * DeleteAcl请求参数结构体
 */
export interface DeleteAclRequest {
  /**
   * <p>ckafka集群实例Id，可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>Acl资源类型，(2:TOPIC，3:GROUP，4:CLUSTER)</p>
   */
  ResourceType: number
  /**
   * <p>资源名称，和resourceType相关，如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称，当resourceType为CLUSTER时，该字段可为空。</p>
   */
  ResourceName: string
  /**
   * <p>Acl操作方式</p><p>枚举值：</p><ul><li>2： ALL</li><li>3： READ</li><li>4： WRITE</li><li>5： CREATE</li><li>6： DELETE</li><li>7： ALTER</li><li>8： DESCRIBE</li><li>9： CLUSTER_ACTION</li><li>10： DESCRIBE_CONFIGS</li><li>11： ALTER_CONFIGS</li><li>12： IDEMPOTENT_WRITE</li></ul><p>合法取值与 ResourceType 相关，传入组合以外的值将返回参数错误。本参数必须与 PermissionType 同时传入</p><ul><li>ResourceType=2（TOPIC）：2、3、4、5、6、7、8、10、11</li><li>ResourceType=3（GROUP）：2、3、6、8</li><li>ResourceType=4（CLUSTER）：2、5、7、8、9、10、11、12</li></ul>
   */
  Operation: number
  /**
   * <p>权限类型，当前ckafka支持ALLOW(相当于白名单)，其它用于后续兼容开源kafka的acl时使用</p><p>枚举值：</p><ul><li>2： DENY</li><li>3： ALLOW</li></ul><p>本参数必须与 Operation 同时传入</p>
   */
  PermissionType: number
  /**
   * <p>默认为*，表示任何host都可以访问，当前ckafka不支持host为*，但是后面开源kafka的产品化会直接支持</p><p>删除时与 Principal、Operation、PermissionType 一起参与精确匹配</p>
   */
  Host?: string
  /**
   * <p>用户列表，默认为User:*，表示任何user都可以访问，当前用户只能是用户列表中包含的用户</p><p>删除时不校验该用户是否仍存在，允许清理已删除用户的残留策略；该参数与 Host、Operation、PermissionType 一起参与精确匹配</p>
   */
  Principal?: string
}

/**
 * DeleteThrottleRule请求参数结构体
 */
export interface DeleteThrottleRuleRequest {
  /**
   * 限流规则Id
   */
  ThrottleRuleId: string
  /**
   * 实例标识
   */
  InstanceId: string
}

/**
 * RouteDTO
 */
export interface RouteDTO {
  /**
   * 路由Id
   */
  RouteId?: number
}

/**
 * DescribeDatahubTask返回参数结构体
 */
export interface DescribeDatahubTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: DescribeDatahubTaskRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FetchLatestDatahubMessageList请求参数结构体
 */
export interface FetchLatestDatahubMessageListRequest {
  /**
   * <p>弹性topic名称</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/86863">DescribeDatahubTopics</a></p>
   */
  Name: string
  /**
   * <p>分区id</p>
   */
  Partition: number
  /**
   * <p>位点信息</p>
   */
  Offset?: number
  /**
   * <p>最大查询条数</p><p>取值范围：[1, 100]</p>
   */
  MessageCount?: number
}

/**
 * PauseDatahubTask返回参数结构体
 */
export interface PauseDatahubTaskResponse {
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: DatahubTaskIdRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateConnectResource返回参数结构体
 */
export interface CreateConnectResourceResponse {
  /**
   * <p>连接源的Id</p>
   */
  Result?: ConnectResourceResourceIdResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 订阅信息实体
 */
export interface SubscribedInfo {
  /**
   * 订阅的主题名
   */
  TopicName?: string
  /**
   * 订阅的分区
   */
  Partition?: Array<number | bigint>
  /**
   * 分区offset信息
   */
  PartitionOffset?: Array<PartitionOffset>
  /**
   * 订阅的主题ID
   */
  TopicId?: string
}

/**
 * 值支持一拆多，即将一个值拆为一个数组
 */
export interface SplitParam {
  /**
   * 分隔符
   */
  Regex: string
}

/**
 * DescribeAccessPolicy请求参数结构体
 */
export interface DescribeAccessPolicyRequest {
  /**
   * <p>实例ID</p>
   */
  InstanceId: string
  /**
   * <p>路由ID</p>
   */
  RouteId: number
}

/**
 * 详细类别的价格
 */
export interface InquiryDetailPrice {
  /**
   * 额外内网带宽价格
注意：此字段可能返回 null，表示取不到有效值。
   */
  BandwidthPrice?: InquiryBasePrice
  /**
   * 硬盘价格
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskPrice?: InquiryBasePrice
  /**
   * 额外分区价格
注意：此字段可能返回 null，表示取不到有效值。
   */
  PartitionPrice?: InquiryBasePrice
  /**
   * 额外Topic价格
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopicPrice?: InquiryBasePrice
  /**
   * 实例套餐价格
   */
  InstanceTypePrice?: InquiryBasePrice
}

/**
 * InquireCkafkaPrice接口询价返回值
 */
export interface InquireCkafkaPriceResp {
  /**
   * 实例价格
   */
  InstancePrice?: InquiryPrice
  /**
   * 公网带宽价格
注意：此字段可能返回 null，表示取不到有效值。
   */
  PublicNetworkBandwidthPrice?: InquiryPrice
}

/**
 * DescribeDatahubTasks返回参数结构体
 */
export interface DescribeDatahubTasksResponse {
  /**
   * <p>返回任务查询结果</p>
   */
  Result?: DescribeDatahubTasksRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * FetchMessageByOffset返回参数结构体
 */
export interface FetchMessageByOffsetResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: ConsumerRecord
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据处理——Value处理参数——正则替换参数
 */
export interface RegexReplaceParam {
  /**
   * 正则表达式
   */
  Regex: string
  /**
   * 替换新值
   */
  NewValue: string
}

/**
 * DescribeSecurityGroupRoutes返回参数结构体
 */
export interface DescribeSecurityGroupRoutesResponse {
  /**
   * 返回的安全组路由信息结果对象
   */
  Result?: SecurityGroupRouteResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AclRule列表接口出参
 */
export interface AclRule {
  /**
   * ACL规则名
   */
  RuleName?: string
  /**
   * ckafka集群实例Id
   */
  InstanceId?: string
  /**
   * ACL规则匹配类型，目前只支持前缀匹配，枚举值列表：PREFIXED
   */
  PatternType?: string
  /**
   * 表示前缀匹配的前缀的值
   */
  Pattern?: string
  /**
   * Acl资源类型,目前只支持Topic,枚举值列表：Topic
   */
  ResourceType?: string
  /**
   * 该规则所包含的ACL信息
   */
  AclList?: string
  /**
   * 规则所创建的时间
   */
  CreateTimeStamp?: string
  /**
   * 预设ACL规则是否应用到新增的topic中
   */
  IsApplied?: number
  /**
   * 规则更新时间
   */
  UpdateTimeStamp?: string
  /**
   * 规则的备注
   */
  Comment?: string
  /**
   * 其中一个显示的对应的TopicName
   */
  TopicName?: string
  /**
   * 应用该ACL规则的Topic数
   */
  TopicCount?: number
  /**
   * patternType的中文显示
   */
  PatternTypeTitle?: string
}

/**
 * DescribeACL返回参数结构体
 */
export interface DescribeACLResponse {
  /**
   * 返回的ACL结果集对象
   */
  Result?: AclResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateMetaDataAndOffsetSyncDatahubTask返回参数结构体
 */
export interface CreateMetaDataAndOffsetSyncDatahubTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateDatahubTaskRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * topic消息堆积、占用磁盘排行
 */
export interface TopicMessageHeapRanking {
  /**
   * 主题ID
   */
  TopicId?: string
  /**
   * 主题名称
   */
  TopicName?: string
  /**
   * 分区数
   */
  PartitionNum?: number
  /**
   * 副本数
   */
  ReplicaNum?: number
  /**
   * Topic 流量，单位为MB。
   */
  TopicTraffic?: string
  /**
   * topic消息堆积/占用磁盘，单位为Bytes。
   */
  MessageHeap?: number
}

/**
 * InquireCkafkaPrice请求参数结构体
 */
export interface InquireCkafkaPriceRequest {
  /**
   * 国内站标准版填写standards2, 国际站标准版填写standard,专业版填写profession,高级版填写premium
   */
  InstanceType: string
  /**
   * 购买/续费付费类型(购买时不填的话, 默认获取购买包年包月一个月的费用)
   */
  InstanceChargeParam?: InstanceChargeParam
  /**
   * 购买/续费时购买的实例数量(不填时, 默认为1个)
   */
  InstanceNum?: number
  /**
   * 实例内网带宽大小, 单位MB/s (购买时必填，专业版/高级版询价时带宽信息必填)
   */
  Bandwidth?: number
  /**
   * 实例的硬盘购买类型以及大小 (购买时必填，专业版/高级版询价时磁盘信息必填)

   */
  InquiryDiskParam?: InquiryDiskParam
  /**
   * 实例消息保留时间大小, 单位小时 (购买时必填)
   */
  MessageRetention?: number
  /**
   * 购买实例topic数, 单位个 (购买时必填)
   */
  Topic?: number
  /**
   * 购买实例分区数, 单位个 (购买时必填，专业版/高级版询价时带宽信息必填)
分区上限 最大值: 40000,步长: 100
可以通过以下链接查看规格限制: https://cloud.tencent.com/document/product/597/122563

   */
  Partition?: number
  /**
   * 购买地域, 可通过查看DescribeCkafkaZone这个接口获取ZoneId
   */
  ZoneIds?: Array<number | bigint>
  /**
   * 标记操作, 新购填写purchase, 续费填写renew, (不填时, 默认为purchase)
   */
  CategoryAction?: string
  /**
   * 国内站购买的版本, sv_ckafka_instance_s2_1(入门型), sv_ckafka_instance_s2_2(标准版), sv_ckafka_instance_s2_3(进阶型), 如果instanceType为standards2, 但该参数为空, 则默认值为sv_ckafka_instance_s2_1
   */
  BillType?: string
  /**
   * 公网带宽计费模式, 目前只有专业版支持公网带宽 (购买公网带宽时必填),取值为3的倍数
   */
  PublicNetworkParam?: InquiryPublicNetworkParam
  /**
   * 续费时的实例id, 续费时填写
   */
  InstanceId?: string
}

/**
 * DescribeCkafkaZone请求参数结构体
 */
export interface DescribeCkafkaZoneRequest {
  /**
   * cdc集群Id
   */
  CdcId?: string
}

/**
 * 各版本销售信息
 */
export interface SaleInfo {
  /**
   * <p>手动设置的flag标志，true表示售罄，false表示可售。</p>
   */
  Flag?: boolean
  /**
   * <p>ckafka版本号(1.1.1/2.4.2/0.10.2/3.9.2)</p>
   */
  Version?: string
  /**
   * <p>专业版、标准版标志</p>
   */
  Platform?: string
  /**
   * <p>售罄标志：true售罄</p>
   */
  SoldOut?: boolean
}

/**
 * Iceberg接入参数
 */
export interface IcebergParam {
  /**
   * <p>Iceberg 连接资源 (EMR 实例)</p>
   */
  Resource?: string
  /**
   * <p>目标数据库名（Hive catalog 下的 namespace），必填</p>
   */
  Database?: string
  /**
   * <p>目标表名</p>
   */
  TableName?: string
  /**
   * <p>消息解析格式，当前仅支持 JSON</p><p>枚举值：</p><ul><li>JSON： JSON解析格式</li></ul>
   */
  SchemeType?: string
  /**
   * <p>表字段扩展开关</p><p>枚举值：</p><ul><li>true： 开</li><li>false： 关</li></ul>
   */
  EnableFieldExtension?: boolean
  /**
   * <p>Upset/CDC 模式，默认off</p><p>枚举值：</p><ul><li>Off： Off</li><li>UPSERT： UPSERT</li><li>CDC： CDC</li></ul>
   */
  UpsertMode?: string
  /**
   * <p>主键字段：UPSERT / CDC 模式必填（多个字段以英文逗号分隔）</p>
   */
  PrimaryKeys?: string
}

/**
 * DescribeGroup的返回
 */
export interface GroupResponse {
  /**
   * 计数
   */
  TotalCount?: number
  /**
   * GroupList
   */
  GroupList?: Array<DescribeGroup>
  /**
   * 消费分组配额
   */
  GroupCountQuota?: number
}

/**
 * FetchMessageListByTimestamp请求参数结构体
 */
export interface FetchMessageListByTimestampRequest {
  /**
   * ckafka集群实例Id
   */
  InstanceId: string
  /**
   * 主题名
   */
  Topic: string
  /**
   * 分区id
   */
  Partition?: number
  /**
   * 查询开始时间，13位时间戳
   */
  StartTime?: number
  /**
   * 最大查询条数，默认20，最大20, 最小1
   */
  SinglePartitionRecordNumber?: number
}

/**
 * DeleteConnectResource请求参数结构体
 */
export interface DeleteConnectResourceRequest {
  /**
   * <p>连接源的Id</p>
   */
  ResourceId: string
}

/**
 * DescribeTopicAttributes返回参数结构体
 */
export interface DescribeTopicAttributesResponse {
  /**
   * 返回的结果对象
   */
  Result?: TopicAttributesResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateConsumer返回参数结构体
 */
export interface CreateConsumerResponse {
  /**
   * 创建消费者组返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 路由信息返回对象
 */
export interface RouteResponse {
  /**
   * 路由信息列表
   */
  Routers?: Array<Route>
}

/**
 * DescribeGroup返回参数结构体
 */
export interface DescribeGroupResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: GroupResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeTopicSubscribeGroup接口出参
 */
export interface TopicSubscribeGroup {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * 消费分组状态数量信息
   */
  StatusCountInfo?: string
  /**
   * 消费分组信息
   */
  GroupsInfo?: Array<GroupInfoResponse>
  /**
   * 此次请求是否异步的状态。实例里分组较少的会直接返回结果,Status为1。当分组较多时,会异步更新缓存，Status为0时不会返回分组信息，直至Status为1更新完毕返回结果。
   */
  Status?: number
}

/**
 * DeleteUser返回参数结构体
 */
export interface DeleteUserResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateAcl请求参数结构体
 */
export interface CreateAclRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * Acl资源类型，(2:TOPIC，3:GROUP，4:CLUSTER)
   */
  ResourceType: number
  /**
   * Acl操作方式，(2:ALL，3:READ，4:WRITE，5:CREATE，6:DELETE，7:ALTER，8:DESCRIBE，9:CLUSTER_ACTION，10:DESCRIBE_CONFIGS，11:ALTER_CONFIGS，12:IDEMPOTENT_WRITE)
   */
  Operation: number
  /**
   * 权限类型，(2:DENY，3:ALLOW)，当前ckafka支持ALLOW(相当于白名单)，其它用于后续兼容开源kafka的acl时使用
   */
  PermissionType: number
  /**
   * 资源名称，和resourceType相关，如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称，当resourceType为CLUSTER时，该字段可为空。
   */
  ResourceName?: string
  /**
   * 默认为*，表示任何host都可以访问。支持填写IP或网段，支持“;”分隔。
   */
  Host?: string
  /**
   * 用户列表，默认为User:*，表示任何user都可以访问，当前用户只能是用户列表中包含的用户。传入时需要加 User: 前缀,如用户A则传入User:A。
   */
  Principal?: string
  /**
   * 资源名称列表,Json字符串格式。ResourceName和resourceNameList只能指定其中一个。
   */
  ResourceNameList?: string
}

/**
 * CreateConnectResource请求参数结构体
 */
export interface CreateConnectResourceRequest {
  /**
   * <p>连接源名称</p>
   */
  ResourceName: string
  /**
   * <p>连接源类型</p>
   */
  Type: string
  /**
   * <p>连接源描述</p>
   */
  Description?: string
  /**
   * <p>Dts配置，Type为DTS时必填</p>
   */
  DtsConnectParam?: DtsConnectParam
  /**
   * <p>MongoDB配置，Type为MONGODB时必填</p>
   */
  MongoDBConnectParam?: MongoDBConnectParam
  /**
   * <p>Es配置，Type为ES时必填</p>
   */
  EsConnectParam?: EsConnectParam
  /**
   * <p>ClickHouse配置，Type为CLICKHOUSE时必填</p>
   */
  ClickHouseConnectParam?: ClickHouseConnectParam
  /**
   * <p>MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时必填</p>
   */
  MySQLConnectParam?: MySQLConnectParam
  /**
   * <p>PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时必填</p>
   */
  PostgreSQLConnectParam?: PostgreSQLConnectParam
  /**
   * <p>MariaDB配置，Type为MARIADB时必填</p>
   */
  MariaDBConnectParam?: MariaDBConnectParam
  /**
   * <p>SQLServer配置，Type为SQLSERVER时必填</p>
   */
  SQLServerConnectParam?: SQLServerConnectParam
  /**
   * <p>Doris 配置，Type为 DORIS 时必填</p>
   */
  DorisConnectParam?: DorisConnectParam
  /**
   * <p>Kafka配置，Type为 KAFKA 时必填</p>
   */
  KafkaConnectParam?: KafkaConnectParam
  /**
   * <p>MQTT配置，Type为 MQTT 时必填</p>
   */
  MqttConnectParam?: MqttConnectParam
  /**
   * <p>Iceberg配置，Type为ICEBERG时必填</p>
   */
  IcebergConnectParam?: IcebergConnectParam
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * ModifyRouteSecurityGroups返回参数结构体
 */
export interface ModifyRouteSecurityGroupsResponse {
  /**
   * 	返回结果
   */
  Result?: SecurityGroupRouteOperateResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 创建数据转储返回值
 */
export interface CreateDatahubTaskRes {
  /**
   * 转储任务id
   */
  TaskId?: string
  /**
   * 数据转储Id
   */
  DatahubId?: string
}

/**
 * ModifyInstanceAttributes返回参数结构体
 */
export interface ModifyInstanceAttributesResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * topic链接信息
 */
export interface DescribeConnectInfoResultDTO {
  /**
   * ip地址
注意：此字段可能返回 null，表示取不到有效值。
   */
  IpAddr?: string
  /**
   * 连结时间
注意：此字段可能返回 null，表示取不到有效值。
   */
  Time?: string
  /**
   * 是否支持的版本
   */
  IsUnSupportVersion?: boolean
}

/**
 * CreateMetaSyncDatahubTask请求参数结构体
 */
export interface CreateMetaSyncDatahubTaskRequest {
  /**
   * <p>连接器任务名称</p><p>64字符内</p>
   */
  TaskName: string
  /**
   * <p>同步源连接</p><p>参数格式：resource-test</p>
   */
  SourceResourceId: string
  /**
   * <p>同步目标连接</p><p>参数格式：resource-test</p>
   */
  TargetResourceId: string
  /**
   * <p>连接器任务描述</p><p>128字符内</p>
   */
  Description?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * topic副本及详细信息
 */
export interface TopicInSyncReplicaInfo {
  /**
   * 分区名称
   */
  Partition?: string
  /**
   * Leader Id
   */
  Leader?: number
  /**
   * 副本集
   */
  Replica?: string
  /**
   * ISR
   */
  InSyncReplica?: string
  /**
   * 起始Offset
   */
  BeginOffset?: number
  /**
   * 末端Offset
   */
  EndOffset?: number
  /**
   * 消息数
   */
  MessageCount?: number
  /**
   * 未同步副本集
   */
  OutOfSyncReplica?: string
}

/**
 * DescribeRegion请求参数结构体
 */
export interface DescribeRegionRequest {
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>返回最大结果数</p>
   */
  Limit?: number
  /**
   * <p>业务字段，可忽略</p><p>枚举值：</p><ul><li>ckafka： ckafka业务</li><li>cmq： cmq业务</li></ul><p>默认值：ckafka</p>
   */
  Business?: string
  /**
   * <p>cdc专有集群业务字段，可忽略</p>
   */
  CdcId?: string
}

/**
 * CreateThrottleRule请求参数结构体
 */
export interface CreateThrottleRuleRequest {
  /**
   * <p>实例Id</p>
   */
  InstanceId: string
  /**
   * <p>限流类型:</p><p>枚举值：</p><ul><li>1： 用户/客户端限流</li><li>2： 消费组维度限流</li><li>3： Topic限流</li></ul>
   */
  ThrottleType: number
  /**
   * <p>消费组名</p>
   */
  GroupNameList?: Array<string>
  /**
   * <p>消费限流值,生产消费限流值,必填一个单位MB/s</p>
   */
  ConsumeThrottle?: number
  /**
   * <p>生产限流值,生产消费限流值,单位MB/s</p>
   */
  ProduceThrottle?: number
  /**
   * <p>用户客户端id</p>
   */
  ClientIdList?: Array<string>
  /**
   * <p>用户名</p>
   */
  UserNameList?: Array<string>
  /**
   * <p>topic名称</p>
   */
  TopicNameList?: Array<string>
}

/**
 * ModifyRouteSecurityGroups请求参数结构体
 */
export interface ModifyRouteSecurityGroupsRequest {
  /**
   * 实例路由
   */
  InstanceRoute: InstanceRoute
  /**
   * 修改后的安全组有序列表。
注意:不指定此参数或传空列表则代表解绑所有关联的安全组。
   */
  SecurityGroupIds?: Array<string>
}

/**
 * Dts连接源参数
 */
export interface DtsConnectParam {
  /**
   * Dts的连接port
   */
  Port: number
  /**
   * Dts消费分组的Id
   */
  GroupId: string
  /**
   * Dts消费分组的账号
   */
  UserName: string
  /**
   * Dts消费分组的密码
   */
  Password: string
  /**
   * Dts实例Id
   */
  Resource: string
  /**
   * Dts订阅的topic
   */
  Topic: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
}

/**
 * ModifyAccessPolicy请求参数结构体
 */
export interface ModifyAccessPolicyRequest {
  /**
   * <p>实例ID</p>
   */
  InstanceId: string
  /**
   * <p>路由ID</p>
   */
  RouteId: number
  /**
   * <p>公网IP白名单配置</p><p>不传默认删除全部配置</p>
   */
  IpWhitelist?: Array<IpWhitelistDTO>
}

/**
 * 消费组偏移量返回结果
 */
export interface GroupOffsetResponse {
  /**
   * 符合调节的总结果数
   */
  TotalCount?: number
  /**
   * 该主题分区数组，其中每个元素为一个 json object
   */
  TopicList?: Array<GroupOffsetTopic>
}

/**
 * ACL返回结果集
 */
export interface AclResponse {
  /**
   * 符合条件的总数据条数
   */
  TotalCount?: number
  /**
   * ACL列表
   */
  AclList?: Array<Acl>
}

/**
 * Map参数
 */
export interface MapParam {
  /**
   * key值
   */
  Key: string
  /**
   * 类型，DEFAULT默认，DATE系统预设-时间戳，CUSTOMIZE自定义，MAPPING映射
   */
  Type?: string
  /**
   * 值
   */
  Value?: string
}

/**
 * Ctsdb连接源参数
 */
export interface CtsdbConnectParam {
  /**
   * Ctsdb的连接port
   */
  Port?: number
  /**
   * Ctsdb连接源的实例vip
   */
  ServiceVip?: string
  /**
   * Ctsdb连接源的vpcId
   */
  UniqVpcId?: string
  /**
   * Ctsdb连接源的用户名
   */
  UserName?: string
  /**
   * Ctsdb连接源的密码
   */
  Password?: string
  /**
   * Ctsdb连接源的实例资源
   */
  Resource?: string
}

/**
 * ModifyInstanceAttributes请求参数结构体
 */
export interface ModifyInstanceAttributesRequest {
  /**
   * <p>ckafka集群实例Id,可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>实例日志的最长保留时间，单位分钟，最大90天，最小为1min</p>
   */
  MsgRetentionTime?: number
  /**
   * <p>ckafka集群实例Name</p>
   */
  InstanceName?: string
  /**
   * <p>实例配置</p>
   */
  Config?: ModifyInstanceAttributesConfig
  /**
   * <p>动态消息保留策略配置</p>
   */
  DynamicRetentionConfig?: DynamicRetentionTime
  /**
   * <p>用于修改升级版本或升配定时任务的执行时间，Unix时间戳，精确到秒</p>
   */
  RebalanceTime?: number
  /**
   * <p>公网带宽 最小3Mbps  最大999Mbps 仅专业版支持填写</p>
   */
  PublicNetwork?: number
  /**
   * <p>动态硬盘扩容策略配置</p>
   * @deprecated
   */
  DynamicDiskConfig?: DynamicDiskConfig
  /**
   * <p>实例级别单条消息大小（单位byte)  最大 12582912(不包含)  最小1024(不包含)</p>
   */
  MaxMessageByte?: number
  /**
   * <p>是否允许未同步的副本选为 leader: 1 开启  0 关闭</p>
   */
  UncleanLeaderElectionEnable?: number
  /**
   * <p>实例删除保护开关: 1 开启  0 关闭</p>
   */
  DeleteProtectionEnable?: number
  /**
   * <p>实例级别消息保留大小</p><p>单位：byte</p><p>默认值：-1</p><p>实例级别消息保留大小</p>
   */
  RetentionBytes?: number
  /**
   * <p>是否封禁高风险admin接口; true则封禁高风险adminApi; 关闭后不支持打开,仅专业版支持; 默认是false 对高风险admin接口不做处理</p>
   */
  AdminSecurity?: boolean
  /**
   * <p>事务ID最大空闲时间，超时未提交的事务将被标记为过期</p><p>取值范围：[3600000, 604800000]</p><p>单位：ms</p>
   */
  TransactionalIdExpirationMs?: number
}

/**
 * 消费者组消费速度排行
 */
export interface ConsumerGroupSpeed {
  /**
   * 消费者组名称
   */
  ConsumerGroupName?: string
  /**
   * 消费速度 Count/Minute
   */
  Speed?: number
}

/**
 * CreateAclRule返回参数结构体
 */
export interface CreateAclRuleResponse {
  /**
   * 规则的唯一表示Key
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Table、Topic路由
 */
export interface TableMapping {
  /**
   * 库名
   */
  Database: string
  /**
   * 表名，多个表,（逗号）隔开
   */
  Table: string
  /**
   * Topic名称
   */
  Topic: string
  /**
   * Topic ID
   */
  TopicId: string
}

/**
 * FetchDatahubMessageByOffset返回参数结构体
 */
export interface FetchDatahubMessageByOffsetResponse {
  /**
   * 返回结果
   */
  Result?: ConsumerRecord
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDatahubTask请求参数结构体
 */
export interface DeleteDatahubTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
}

/**
 * 数据处理——处理链
 */
export interface FieldParam {
  /**
   * 解析
   */
  Analyse: AnalyseParam
  /**
   * 二次解析
   */
  SecondaryAnalyse?: SecondaryAnalyseParam
  /**
   * 数据处理
   */
  SMT?: Array<SMTParam>
  /**
   * 测试结果
   */
  Result?: string
  /**
   * 解析结果
   */
  AnalyseResult?: Array<SMTParam>
  /**
   * 二次解析结果
   */
  SecondaryAnalyseResult?: Array<SMTParam>
  /**
   * JSON格式解析结果
   */
  AnalyseJsonResult?: string
  /**
   * JSON格式二次解析结果
   */
  SecondaryAnalyseJsonResult?: string
}

/**
 * ModifyConnectResource返回参数结构体
 */
export interface ModifyConnectResourceResponse {
  /**
   * <p>连接源的Id</p>
   */
  Result?: ConnectResourceResourceIdResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeGroup请求参数结构体
 */
export interface DescribeGroupRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>搜索关键字</p>
   */
  SearchWord?: string
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>最大返回数量</p><p>默认值：20</p>
   */
  Limit?: number
  /**
   * <p>仅支持 GroupState 筛选,   支持的筛选状态有 Empty/Stable  注意：该参数只能在2.8/3.2 版本生效</p>
   */
  Filters?: Array<Filter>
}

/**
 * InstanceScalingDown请求参数结构体
 */
export interface InstanceScalingDownRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 缩容模式  1:稳定变配 
2.高速变配
   */
  UpgradeStrategy: number
  /**
   * 磁盘大小 单位 GB     最大值为500000,步长100
可以通过以下链接查看规格限制：https://cloud.tencent.com/document/product/597/122562


   */
  DiskSize?: number
  /**
   * 峰值带宽 单位 MB/s
可以通过以下链接查看规格限制及对应步长: https://cloud.tencent.com/document/product/597/11745
   */
  BandWidth?: number
  /**
   * 分区上限 最大值: 40000, 步长: 100
可以通过以下链接查看规格限制: https://cloud.tencent.com/document/product/597/122563

   */
  Partition?: number
}

/**
 * CreateCdcCluster请求参数结构体
 */
export interface CreateCdcClusterRequest {
  /**
   * cdc的id
   */
  CdcId: string
  /**
   * vpcId,一个地域只有唯一一个vpcid用于CDC
   */
  CdcVpcId: string
  /**
   * 每个CDC集群有唯一一个子网ID
   */
  CdcSubnetId: string
  /**
   * 所在可用区ID
   */
  ZoneId: number
  /**
   * 实例带宽,单位MB/s; 最小值:20MB/s, 高级版最大值:360MB/s,专业版最大值:100000MB/s  标准版固定带宽规格: 40MB/s, 100MB/s, 150MB/s
   */
  Bandwidth: number
  /**
   * cdc集群的总磁盘
   */
  DiskSize: number
  /**
   * ckafka集群实例磁盘类型
   */
  DiskType: string
  /**
   * 系统盘类型
   */
  SystemDiskType: string
}

/**
 * DescribeInstancesDetail请求参数结构体
 */
export interface DescribeInstancesDetailRequest {
  /**
   * <p>（过滤条件）按照实例ID过滤</p>
   */
  InstanceId?: string
  /**
   * <p>（过滤条件）按照实例名,实例Id,可用区,私有网络id,子网id 过滤，支持模糊查询</p>
   */
  SearchWord?: string
  /**
   * <p>（过滤条件）实例的状态，不填默认返回全部</p><p>枚举值：</p><ul><li>-1： 创建失败</li><li>0： 创建中</li><li>1： 运行中</li><li>2： 删除中</li><li>3： 已删除</li><li>4： 删除失败</li><li>5： 隔离中</li><li>7： 升级中</li></ul>
   */
  Status?: Array<number | bigint>
  /**
   * <p>偏移量，不填默认为0。</p>
   */
  Offset?: number
  /**
   * <p>返回数量，不填则默认10，最大值20。</p>
   */
  Limit?: number
  /**
   * <p>匹配标签key值。</p>
   */
  TagKey?: string
  /**
   * <p>过滤器。filter.Name 支持(&#39;Ip&#39;, &#39;VpcId&#39;, &#39;SubNetId&#39;, &#39;InstanceType&#39;,&#39;InstanceId&#39;) ,filter.Values最多传递10个值.</p>
   */
  Filters?: Array<Filter>
  /**
   * <p>已经废弃， 使用InstanceIdList</p>
   * @deprecated
   */
  InstanceIds?: string
  /**
   * <p>按照实例ID过滤</p>
   */
  InstanceIdList?: Array<string>
  /**
   * <p>根据标签列表过滤实例（取交集）</p>
   */
  TagList?: Array<Tag>
}

/**
 * 数据处理——Value处理参数——Jsonpath替换参数
 */
export interface JsonPathReplaceParam {
  /**
   * 被替换值，Jsonpath表达式
   */
  OldValue: string
  /**
   * 替换值，Jsonpath表达式或字符串
   */
  NewValue: string
}

/**
 * 普罗米修斯打通的vipVport
 */
export interface PrometheusDTO {
  /**
   * export类型（JmxExport\NodeExport）
   */
  Type?: string
  /**
   * vip
   */
  SourceIp?: string
  /**
   * vport
   */
  SourcePort?: number
  /**
   * broker地址
   */
  BrokerIp?: string
  /**
   * VPC ID信息
   */
  VpcId?: string
  /**
   * 子网ID信息
   */
  SubnetId?: string
}

/**
 * CreateConsumer请求参数结构体
 */
export interface CreateConsumerRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 消费分组名称
   */
  GroupName: string
  /**
   * 主题名，TopicName、TopicNameList 需要显示指定一个存在的主题名
   */
  TopicName?: string
  /**
   * 主题名列表
   */
  TopicNameList?: Array<string>
}

/**
 * CreateDatahubTopic返回参数结构体
 */
export interface CreateDatahubTopicResponse {
  /**
   * <p>返回创建结果</p>
   */
  Result?: DatahubTopicResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MQTT连接源参数
 */
export interface MqttConnectParam {
  /**
   * MQTT的连接port
   */
  Port: number
  /**
   * MQTT连接源的用户名
   */
  UserName: string
  /**
   * MQTT连接源的密码
   */
  Password: string
  /**
   * MQTT连接源的实例资源
   */
  Resource: string
  /**
   * MQTT的连接ip
   */
  ServiceVip: string
  /**
   * MQTT Instance vpc-id
   */
  UniqVpcId: string
  /**
   * 是否为自建集群
   */
  SelfBuilt?: boolean
  /**
   * 是否更新到关联的Dip任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsUpdate?: boolean
  /**
   * MQTT连接源的实例资源地域, 跨地域时必填
   */
  Region?: string
  /**
   * IP
   */
  Ip?: string
}

/**
 * FetchDatahubMessageByOffset请求参数结构体
 */
export interface FetchDatahubMessageByOffsetRequest {
  /**
   * 弹性topic名称，可通过[DescribeDatahubTopics](https://cloud.tencent.com/document/product/597/86863)接口获取
   */
  Name: string
  /**
   * 分区id
   */
  Partition: number
  /**
   * 位点信息
   */
  Offset: number
}

/**
 * Topic 副本及详情数据集合
 */
export interface TopicInSyncReplicaResult {
  /**
   * Topic详情及副本合集
   */
  TopicInSyncReplicaList?: Array<TopicInSyncReplicaInfo>
  /**
   * 总计个数
   */
  TotalCount?: number
}

/**
 * DescribeDatahubGroupOffsets请求参数结构体
 */
export interface DescribeDatahubGroupOffsetsRequest {
  /**
   * （过滤条件）按照实例 ID 过滤
   */
  Name: string
  /**
   * Kafka 消费分组
   */
  Group: string
  /**
   * 模糊匹配 topicName
   */
  SearchWord?: string
  /**
   * 本次查询的偏移位置，默认为0
   */
  Offset?: number
  /**
   * 本次返回结果的最大个数，默认为50，最大值为50
   */
  Limit?: number
}

/**
 * 询价返回参数
 */
export interface InquiryBasePrice {
  /**
   * 单位原价
   */
  UnitPrice?: number
  /**
   * 折扣单位价格
   */
  UnitPriceDiscount?: number
  /**
   * 合计原价
   */
  OriginalPrice?: number
  /**
   * 折扣合计价格
   */
  DiscountPrice?: number
  /**
   * 折扣(单位是%)
   */
  Discount?: number
  /**
   * 商品数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  GoodsNum?: number
  /**
   * 付费货币
注意：此字段可能返回 null，表示取不到有效值。
   */
  Currency?: string
  /**
   * 硬盘专用返回参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskType?: string
  /**
   * 购买时长
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeSpan?: number
  /**
   * 购买时长单位("m"按月, "h"按小时)
注意：此字段可能返回 null，表示取不到有效值。
   */
  TimeUnit?: string
  /**
   * 购买数量
   */
  Value?: number
}

/**
 * GroupInfo返回数据的实体
 */
export interface GroupInfoResponse {
  /**
   * 错误码，正常为0
   */
  ErrorCode?: string
  /**
   * group 状态描述（常见的为 Empty、Stable、Dead 三种状态）：
Dead：消费分组不存在
Empty：消费分组，当前没有任何消费者订阅
PreparingRebalance：消费分组处于 rebalance 状态
CompletingRebalance：消费分组处于 rebalance 状态
Stable：消费分组中各个消费者已经加入，处于稳定状态
   */
  State?: string
  /**
   * 消费分组选择的协议类型正常的消费者一般为 consumer 但有些系统采用了自己的协议如 kafka-connect 用的就是 connect。只有标准的 consumer 协议，本接口才知道具体的分配方式的格式，才能解析到具体的 partition 的分配情况
   */
  ProtocolType?: string
  /**
   * 消费者 partition 分配算法常见的有如下几种(Kafka 消费者 SDK 默认的选择项为 range)：range、 roundrobin、 sticky
   */
  Protocol?: string
  /**
   * 仅当 state 为 Stable 且 protocol_type 为 consumer 时， 该数组才包含信息
   */
  Members?: Array<GroupInfoMember>
  /**
   * 消费分组名称
   */
  Group?: string
}

/**
 * BatchModifyGroupOffsets请求参数结构体
 */
export interface BatchModifyGroupOffsetsRequest {
  /**
   * <p>消费分组名称</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40840">DescribeGroup</a></p>
   */
  GroupName: string
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>partition信息</p>
   */
  Partitions: Array<Partitions>
  /**
   * <p>指定topic，默认所有topic</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40847">DescribeTopic</a></p>
   */
  TopicName?: Array<string>
}

/**
 * AssociateRoutesSecurityGroup请求参数结构体
 */
export interface AssociateRoutesSecurityGroupRequest {
  /**
   * 绑定路由的列表
   */
  InstanceRoutes: Array<InstanceRoute>
  /**
   * 安全组id
   */
  SecurityGroupId: string
}

/**
 * 聚合的实例状态返回结果
 */
export interface InstanceResponse {
  /**
   * 符合条件的实例列表
   */
  InstanceList?: Array<Instance>
  /**
   * 符合条件的结果总数
   */
  TotalCount?: number
}

/**
 * Datahub主题
 */
export interface DatahubTopicDTO {
  /**
   * 名称
   */
  Name?: string
  /**
   * Topic名称
   */
  TopicName?: string
  /**
   * Topic Id
   */
  TopicId?: string
  /**
   * 分区数
   */
  PartitionNum?: number
  /**
   * 过期时间，单位ms
   */
  RetentionMs?: number
  /**
   * 备注
   */
  Note?: string
  /**
   * 状态，1使用中，2删除中
   */
  Status?: number
}

/**
 * ModifyInstancePre请求参数结构体
 */
export interface ModifyInstancePreRequest {
  /**
   * <p>ckafka集群实例Id,可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>磁盘大小 单位 GB     最大值为500000,步长100可以通过以下链接查看规格限制：https://cloud.tencent.com/document/product/597/122562</p>
   */
  DiskSize?: number
  /**
   * <p>峰值带宽 单位 MB/s可以通过以下链接查看规格限制及对应步长: https://cloud.tencent.com/document/product/597/11745</p>
   */
  BandWidth?: number
  /**
   * <p>分区上限 最大值: 40000, 步长: 100可以通过以下链接查看规格限制: https://cloud.tencent.com/document/product/597/122563</p>
   */
  Partition?: number
}

/**
 * Cls类型入参
 */
export interface ClsParam {
  /**
   * 生产的信息是否为json格式
   */
  DecodeJson: boolean
  /**
   * cls日志主题id
   */
  Resource: string
  /**
   * cls日志集id
   */
  LogSet?: string
  /**
   * 当DecodeJson为false时必填
   */
  ContentKey?: string
  /**
   * 指定消息中的某字段内容作为cls日志的时间。
字段内容格式需要是秒级时间戳
   */
  TimeField?: string
}

/**
 * 分区详情
 */
export interface TopicPartitionDO {
  /**
   * Partition 分区ID
   */
  Partition?: number
  /**
   * Leader 运行状态，0表示正常运行
   */
  LeaderStatus?: number
  /**
   * ISR 个数
   */
  IsrNum?: number
  /**
   * 副本个数
   */
  ReplicaNum?: number
}

/**
 * 数据处理-解析参数
 */
export interface AnalyseParam {
  /**
   * 解析格式，JSON，DELIMITER分隔符，REGULAR正则提取，SOURCE处理上层所有结果
   */
  Format: string
  /**
   * 分隔符、正则表达式
   */
  Regex?: string
  /**
   * 需再次处理的KEY——模式
   */
  InputValueType?: string
  /**
   * 需再次处理的KEY——KEY表达式
   */
  InputValue?: string
}

/**
 * 批量修改topic参数
 */
export interface BatchModifyTopicInfo {
  /**
   * 主题名
   */
  TopicName: string
  /**
   * 分区数
   */
  PartitionNum?: number
  /**
   * 备注
   */
  Note?: string
  /**
   * 副本数
   */
  ReplicaNum?: number
  /**
   * 消息删除策略，可以选择delete 或者compact
   */
  CleanUpPolicy?: string
  /**
   * 当producer设置request.required.acks为-1时，min.insync.replicas指定replicas的最小数目
   */
  MinInsyncReplicas?: number
  /**
   * 是否允许非ISR的副本成为Leader
   */
  UncleanLeaderElectionEnable?: boolean
  /**
   * topic维度的消息保留时间（毫秒）范围1 分钟到90 天
   */
  RetentionMs?: number
  /**
   * topic维度的消息保留大小，单位为Byte，范围1 GB到1024 GB。
   */
  RetentionBytes?: number
  /**
   * Segment分片滚动的时长（毫秒），范围1 天到90 天
   */
  SegmentMs?: number
  /**
   * 批次的消息大小，范围1 KB到12 MB
   */
  MaxMessageBytes?: number
  /**
   * 消息保存的时间类型：CreateTime/LogAppendTime
   */
  LogMsgTimestampType?: string
}

/**
 * 消息价格实体
 */
export interface Price {
  /**
   * 折扣价
   */
  RealTotalCost?: number
  /**
   * 原价
   */
  TotalCost?: number
}

/**
 * Es修改连接源参数
 */
export interface EsModifyConnectParam {
  /**
   * <p>Es连接源的实例资源【不支持修改】</p>
   */
  Resource: string
  /**
   * <p>Es的连接port【不支持修改】</p>
   */
  Port?: number
  /**
   * <p>Es连接源的实例vip【不支持修改】</p>
   */
  ServiceVip?: string
  /**
   * <p>Es连接源的vpcId【不支持修改】</p>
   */
  UniqVpcId?: string
  /**
   * <p>Es连接源的用户名</p>
   */
  UserName?: string
  /**
   * <p>Es连接源的密码</p>
   */
  Password?: string
  /**
   * <p>Es连接源是否为自建集群【不支持修改】</p>
   */
  SelfBuilt?: boolean
  /**
   * <p>是否更新到关联的Datahub任务</p>
   */
  IsUpdate?: boolean
  /**
   * <p>es类型</p><p>枚举值：</p><ul><li>CLUSTER： 普通集群es</li><li>SERVERLESS： serverless形态es</li></ul>
   */
  EsType?: string
  /**
   * <p>es版本，默认7.14.2</p><p>默认值：7.14.2</p>
   */
  EsVersion?: string
  /**
   * <p>endpointUrl，es的serverless版本的访问入口地址</p>
   */
  EndpointUrl?: string
  /**
   * <p>集群版 ES 连接协议，默认http协议</p><p>枚举值：</p><ul><li>http： http协议</li><li>https： https协议</li></ul>
   */
  Protocol?: string
}

/**
 * DescribeTypeInstances请求参数结构体
 */
export interface DescribeTypeInstancesRequest {
  /**
   * <p>（过滤条件）按照实例ID过滤</p>
   */
  InstanceId?: string
  /**
   * <p>（过滤条件）按照实例名称过滤，支持模糊查询</p>
   */
  SearchWord?: string
  /**
   * <p>（过滤条件）实例的状态，不填默认返回全部</p><p>枚举值：</p><ul><li>-1： 创建失败</li><li>0： 创建中</li><li>1： 运行中</li><li>2： 删除中</li><li>3： 已删除</li><li>4： 删除失败</li><li>5： 隔离中</li><li>7： 升级中</li></ul>
   */
  Status?: Array<number | bigint>
  /**
   * <p>偏移量，不填默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，不填则默认10，最大值100</p>
   */
  Limit?: number
  /**
   * <p>匹配标签key值。</p>
   */
  TagKey?: string
}

/**
 * SendMessage请求参数结构体
 */
export interface SendMessageRequest {
  /**
   * DataHub接入ID
   */
  DataHubId: string
  /**
   * 发送消息内容(单次请求最多500条)
   */
  Message: Array<BatchContent>
}

/**
 * key-value二次解析
 */
export interface KVParam {
  /**
   * 分隔符
   */
  Delimiter: string
  /**
   * key-value二次解析分隔符
   */
  Regex: string
  /**
   * 保留源Key，默认为false不保留
   */
  KeepOriginalKey?: string
}

/**
 * BatchModifyTopicAttributes请求参数结构体
 */
export interface BatchModifyTopicAttributesRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 主题属性列表 (同一个批次最多支持10个)，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取
   */
  Topic: Array<BatchModifyTopicInfo>
}

/**
 * RenewCkafkaInstance接口出参bigDealIds
 */
export interface RenewCkafkaInstanceResp {
  /**
   * 订单号
   */
  BigDealId?: string
  /**
   * 子订单号
   */
  DealName?: string
}

/**
 * 查询Datahub任务信息
 */
export interface DescribeDatahubTaskRes {
  /**
   * <p>任务ID</p>
   */
  TaskId?: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务类型，SOURCE数据接入，SINK数据流出</p>
   */
  TaskType?: string
  /**
   * <p>状态，-1创建失败，0创建中，1运行中，2删除中，3已删除，4删除失败，5暂停中，6已暂停，7暂停失败，8恢复中，9恢复失败</p>
   */
  Status?: number
  /**
   * <p>数据源</p>
   */
  SourceResource?: DatahubResource
  /**
   * <p>数据目标</p>
   */
  TargetResource?: DatahubResource
  /**
   * <p>Connection列表</p>
   */
  Connections?: Array<Connection>
  /**
   * <p>任务创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>消息处理规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransformParam?: TransformParam
  /**
   * <p>数据接入ID</p>
   */
  DatahubId?: string
  /**
   * <p>绑定的SchemaId</p>
   */
  SchemaId?: string
  /**
   * <p>绑定的Schema名称</p>
   */
  SchemaName?: string
  /**
   * <p>数据处理规则</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TransformsParam?: TransformsParam
  /**
   * <p>异常信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>任务标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>任务描述信息</p>
   */
  Description?: string
  /**
   * <p>1:正常 2:隔离中</p>
   */
  IsolateStatus?: number
  /**
   * <p>并发数</p><p>默认值：1</p>
   */
  TaskMax?: number
  /**
   * <p>并发流量预估参考上限，MB/s</p>
   */
  SyncThrottleLimit?: number
  /**
   * <p>自动扩容 true:自动扩容 false:手动扩容</p><p>默认值：true</p>
   */
  AutoExpandFlag?: boolean
  /**
   * <p>不影响任务执行的警告信息</p>
   */
  WarnMessage?: string
}

/**
 * DescribePrometheus请求参数结构体
 */
export interface DescribePrometheusRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
}

/**
 * FetchMessageListByTimestamp返回参数结构体
 */
export interface FetchMessageListByTimestampResponse {
  /**
   * 返回结果。注意，列表中不返回具体的消息内容（key、value），如果需要查询具体消息内容，请使用FetchMessageByOffset接口
   */
  Result?: Array<ConsumerRecord>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteInstancePost返回参数结构体
 */
export interface DeleteInstancePostResponse {
  /**
   * 返回结果
   */
  Result?: InstanceDeleteResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDatahubTopic请求参数结构体
 */
export interface ModifyDatahubTopicRequest {
  /**
   * <p>弹性topic名称</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/86863">DescribeDatahubTopics</a></p>
   */
  Name: string
  /**
   * <p>消息保留时间，单位：ms，当前最小值为60000ms。</p>
   */
  RetentionMs: number
  /**
   * <p>主题备注</p><p>入参限制：不超过64个字符</p>
   */
  Note?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * CreateMetaAndDataSyncDatahubTask返回参数结构体
 */
export interface CreateMetaAndDataSyncDatahubTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateDatahubTaskRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Datahub主题列表
 */
export interface DescribeDatahubTopicsResp {
  /**
   * 总数
   */
  TotalCount?: number
  /**
   * Topic列表
   */
  TopicList?: Array<DatahubTopicDTO>
}

/**
 * ModifyDatahubTask返回参数结构体
 */
export interface ModifyDatahubTaskResponse {
  /**
   * <p>任务id</p>
   */
  Result?: DatahubTaskIdRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 实例版本信息
 */
export interface InstanceVersion {
  /**
   * <p>ckafka集群实例版本</p>
   */
  KafkaVersion?: string
  /**
   * <p>broker版本信息</p>
   */
  CurBrokerVersion?: string
  /**
   * <p>最新版本信息</p>
   */
  LatestBrokerVersion?: Array<LatestBrokerVersion>
  /**
   * <p>允许跨大版本内核升级</p>
   */
  AllowUpgradeHighVersion?: boolean
  /**
   * <p>允许升级的大版本</p>
   */
  HighVersionSet?: Array<string>
  /**
   * <p>允许小版本号配置自动删除消费者组</p>
   */
  AllowAutoDeleteTimestamp?: boolean
  /**
   * <p>允许修改事务ID过期时间配置</p>
   */
  AllowModifyTxnIdExpiration?: boolean
}

/**
 * DescribeConnectResources返回参数结构体
 */
export interface DescribeConnectResourcesResponse {
  /**
   * <p>连接源列表</p>
   */
  Result?: DescribeConnectResourcesResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeCkafkaVersion返回参数结构体
 */
export interface DescribeCkafkaVersionResponse {
  /**
   * 实例版本信息
   */
  Result?: InstanceVersion
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 主题详情
 */
export interface TopicDetail {
  /**
   * 主题名
   */
  TopicName?: string
  /**
   * 主题Id
   */
  TopicId?: string
  /**
   * 分区数
   */
  PartitionNum?: number
  /**
   * topic副本数  最小值 1,最大值 3
   */
  ReplicaNum?: number
  /**
   * 备注
   */
  Note?: string
  /**
   * 创建时间
   */
  CreateTime?: number
  /**
   * 是否开启ip鉴权白名单，true表示开启，false表示不开启
   */
  EnableWhiteList?: boolean
  /**
   * ip白名单中ip个数
   */
  IpWhiteListCount?: number
  /**
   * 数据备份cos bucket: 转存到cos 的bucket地址
   */
  ForwardCosBucket?: string
  /**
   * 数据备份cos 状态： 1 不开启数据备份，0 开启数据备份
   */
  ForwardStatus?: number
  /**
   * 数据备份到cos的周期频率
   */
  ForwardInterval?: number
  /**
   * 高级配置
   */
  Config?: Config
  /**
   * 消息保留时间配置(用于动态配置变更记录)
   */
  RetentionTimeConfig?: TopicRetentionTimeConfigRsp
  /**
   * 0:正常，1：已删除，2：删除中
   */
  Status?: number
  /**
   * 标签列表
注意：此字段可能返回 null，表示取不到有效值。
   */
  Tags?: Array<Tag>
}

/**
 * dip失败消息写入cls的配置
 */
export interface DropCls {
  /**
   * 是否投递到cls
   */
  DropInvalidMessageToCls?: boolean
  /**
   * 投递cls的地域
   */
  DropClsRegion?: string
  /**
   * 投递cls的账号
   */
  DropClsOwneruin?: string
  /**
   * 投递cls的主题
   */
  DropClsTopicId?: string
  /**
   * 投递cls的日志集id
   */
  DropClsLogSet?: string
}

/**
 * DeleteUser请求参数结构体
 */
export interface DeleteUserRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取。
   */
  InstanceId: string
  /**
   * 用户名称，可通过[DescribeUser](https://cloud.tencent.com/document/product/597/40855)接口获取。
   */
  Name: string
}

/**
 * 批量修改topic属性结果
 */
export interface BatchModifyTopicResultDTO {
  /**
   * ckafka集群实例Id
   */
  InstanceId?: string
  /**
   * 主题名
   */
  TopicName?: string
  /**
   * 操作返回码
   */
  ReturnCode?: string
  /**
   * 操作返回信息
   */
  Message?: string
}

/**
 * DescribeTopicAttributes请求参数结构体
 */
export interface DescribeTopicAttributesRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 主题名称，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取
   */
  TopicName: string
}

/**
 * 用户组实体
 */
export interface ConsumerGroup {
  /**
   * 用户组名称
   */
  ConsumerGroupName?: string
  /**
   * 订阅信息实体
   */
  SubscribedInfo?: Array<SubscribedInfo>
}

/**
 * DescribeDatahubTask请求参数结构体
 */
export interface DescribeDatahubTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
}

/**
 * FetchLatestDatahubMessageList返回参数结构体
 */
export interface FetchLatestDatahubMessageListResponse {
  /**
   * <p>返回结果。</p>
   */
  Result?: Array<ConsumerRecord>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 组偏移量分区对象
 */
export interface GroupOffsetPartition {
  /**
   * topic 的 partitionId
   */
  Partition?: number
  /**
   * consumer 提交的 offset 位置
   */
  Offset?: number
  /**
   * 支持消费者提交消息时，传入 metadata 作为它用，当前一般为空字符串
   */
  Metadata?: string
  /**
   * 错误码
   */
  ErrorCode?: number
  /**
   * 当前 partition 最新的 offset
   */
  LogEndOffset?: number
  /**
   * 未消费的消息个数
   */
  Lag?: number
}

/**
 * 查询Datahub任务列表
 */
export interface DescribeDatahubTasksRes {
  /**
   * 任务总数
   */
  TotalCount?: number
  /**
   * Datahub任务信息列表
   */
  TaskList?: Array<DatahubTaskInfo>
}

/**
 * DescribeInstances返回参数结构体
 */
export interface DescribeInstancesResponse {
  /**
   * <p>返回的结果</p>
   */
  Result?: InstanceResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * BatchModifyTopicAttributes返回参数结构体
 */
export interface BatchModifyTopicAttributesResponse {
  /**
   * 返回结果
   */
  Result?: Array<BatchModifyTopicResultDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 过滤器参数
 */
export interface FilterMapParam {
  /**
   * Key值
   */
  Key: string
  /**
   * 匹配模式，前缀匹配PREFIX，后缀匹配SUFFIX，包含匹配CONTAINS，EXCEPT除外匹配，数值匹配NUMBER，IP匹配IP
   */
  MatchMode: string
  /**
   * Value值
   */
  Value: string
  /**
   * 固定REGULAR
   */
  Type?: string
}

/**
 * 消息字段与 es 索引的映射关系
 */
export interface EsRecordMapping {
  /**
   * es 索引成员名称
   */
  ColumnName?: string
  /**
   * 消息字段名称
   */
  JsonKey?: string
}

/**
 * topic 流量排行
 */
export interface TopicFlowRanking {
  /**
   * 主题Id
   */
  TopicId?: string
  /**
   * 主题名称
   */
  TopicName?: string
  /**
   * 分区数
   */
  PartitionNum?: number
  /**
   * 副本数
   */
  ReplicaNum?: number
  /**
   * Topic 流量,单位MB(设置date时以sum方式聚合)
   */
  TopicTraffic?: string
  /**
   * Topic 消息堆积
   */
  MessageHeap?: number
}

/**
 * GroupInfo内部topic对象
 */
export interface GroupInfoTopics {
  /**
   * 分配的 topic 名称
   */
  Topic?: string
  /**
   * 分配的 partition 信息
   */
  Partitions?: Array<number | bigint>
}

/**
 * 统一返回的TopicResponse
 */
export interface TopicResult {
  /**
   * 返回的主题信息列表
   */
  TopicList?: Array<Topic>
  /**
   * 符合条件的 topic 数量
   */
  TotalCount?: number
}

/**
 * UpgradeBrokerVersion请求参数结构体
 */
export interface UpgradeBrokerVersionRequest {
  /**
   * <p>ckafka集群实例Id</p>
   */
  InstanceId: string
  /**
   * <p>版本升级类型</p><p>枚举值：</p><ul><li>1： 小版本迁移升级(推荐)</li><li>5： 小版原地升级</li></ul>
   */
  Type: number
  /**
   * <p>版本号</p>
   */
  SourceVersion: string
  /**
   * <p>版本号</p>
   */
  TargetVersion: string
  /**
   * <p>延迟时间</p>
   */
  DelayTimeStamp?: string
}

/**
 * 创建预付费接口返回的Data
 */
export interface CreateInstancePreData {
  /**
   * <p>CreateInstancePre返回固定为0，不能作为CheckTaskStatus的查询条件。只是为了保证和后台数据结构对齐。</p>
   */
  FlowId?: number
  /**
   * <p>订单号列表</p>
   */
  DealNames?: Array<string>
  /**
   * <p>ckafka集群实例Id，当购买多个实例时，默认返回购买的第一个实例 id</p>
   */
  InstanceId?: string
  /**
   * <p>订单和购买实例对应映射列表</p>
   */
  DealNameInstanceIdMapping?: Array<DealInstanceDTO>
  /**
   * <p>CAM鉴权返回的eventId</p>
   */
  EventId?: string
}

/**
 * Es连接源参数
 */
export interface EsConnectParam {
  /**
   * <p>Es的连接port</p>
   */
  Port: number
  /**
   * <p>Es连接源的用户名</p>
   */
  UserName: string
  /**
   * <p>Es连接源的密码</p>
   */
  Password: string
  /**
   * <p>Es连接源的实例资源</p>
   */
  Resource: string
  /**
   * <p>Es连接源是否为自建集群</p>
   */
  SelfBuilt: boolean
  /**
   * <p>Es连接源的实例vip，当为腾讯云实例时，必填</p>
   */
  ServiceVip?: string
  /**
   * <p>Es连接源的vpcId，当为腾讯云实例时，必填</p>
   */
  UniqVpcId?: string
  /**
   * <p>是否更新到关联的Datahub任务</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsUpdate?: boolean
  /**
   * <p>es类型</p><p>枚举值：</p><ul><li>CLUSTER： 普通集群es</li><li>SERVERLESS： serverless形态es</li></ul>
   */
  EsType?: string
  /**
   * <p>es版本</p><p>默认值：7.14.2</p>
   */
  EsVersion?: string
  /**
   * <p>endpointUrl，es的serverless版本的访问入口地址</p>
   */
  EndpointUrl?: string
  /**
   * <p>集群版 ES 连接协议，默认http协议</p><p>枚举值：</p><ul><li>http： http协议</li><li>https： https协议</li></ul>
   */
  Protocol?: string
}

/**
 * Ctsdb连接源参数(更新)
 */
export interface CtsdbModifyConnectParam {
  /**
   * Ctsdb的连接port
   */
  Port?: number
  /**
   * Ctsdb连接源的实例vip
   */
  ServiceVip?: string
  /**
   * Ctsdb连接源的vpcId
   */
  UniqVpcId?: string
  /**
   * Ctsdb连接源的用户名
   */
  UserName?: string
  /**
   * Ctsdb连接源的密码
   */
  Password?: string
  /**
   * Ctsdb连接源的实例资源
   */
  Resource?: string
}

/**
 * 动态硬盘扩容配置
 */
export interface DynamicDiskConfig {
  /**
   * 动态硬盘扩容配置开关（0: 关闭，1: 开启）
注意：此字段可能返回 null，表示取不到有效值。
   */
  Enable?: number
  /**
   * 每次磁盘动态扩容大小百分比
注意：此字段可能返回 null，表示取不到有效值。
   */
  StepForwardPercentage?: number
  /**
   * 磁盘配额百分比触发条件，即消息达到此值触发硬盘自动扩容事件
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskQuotaPercentage?: number
  /**
   * 最大扩容硬盘大小，以 GB 为单位
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxDiskSpace?: number
}

/**
 * Doris 连接源修改参数
 */
export interface DorisModifyConnectParam {
  /**
   * Doris 连接源的实例资源
   */
  Resource: string
  /**
   * Doris jdbc 负载均衡连接 port，通常映射到 fe 的 9030 端口
   */
  Port?: number
  /**
   * Doris 连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * Doris 连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * Doris 连接源的用户名
   */
  UserName?: string
  /**
   * Doris 连接源的密码
   */
  Password?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
  /**
   * Doris 连接源是否为自建集群
   */
  SelfBuilt?: boolean
  /**
   * Doris 的 http 负载均衡连接 port，通常映射到 be 的 8040 端口
   */
  BePort?: number
}

/**
 * zone信息实体
 */
export interface ZoneInfo {
  /**
   * <p>可用区</p>
   */
  ZoneId?: string
  /**
   * <p>是否内部APP</p><p>枚举值：</p><ul><li>0： 外部</li><li>1： 内部</li></ul><p>默认值：0</p>
   */
  IsInternalApp?: number
  /**
   * <p>应用标识</p>
   */
  AppId?: number
  /**
   * <p>可用区是否售罄标识，true表示已售罄，false表示未售罄。</p>
   */
  Flag?: boolean
  /**
   * <p>可用区名称</p>
   */
  ZoneName?: string
  /**
   * <p>可用区状态</p><p>枚举值：</p><ul><li>3： 开启</li><li>4： 关闭</li></ul><p>可用区状态以SoldOut为准</p>
   */
  ZoneStatus?: number
  /**
   * <p>额外标识</p>
   * @deprecated
   */
  Exflag?: string
  /**
   * <p>true为售罄，false为未售罄</p>
   */
  SoldOut?: string
  /**
   * <p>标准版售罄信息</p>
   */
  SalesInfo?: Array<SaleInfo>
  /**
   * <p>额外标识</p>
   */
  ExtraFlag?: string
}

/**
 * DescribeTopicSubscribeGroup返回参数结构体
 */
export interface DescribeTopicSubscribeGroupResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: TopicSubscribeGroup
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteAclRule请求参数结构体
 */
export interface DeleteAclRuleRequest {
  /**
   * 实例id信息，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * acl规则名称，可通过DescribeAclRule接口获取。
   */
  RuleName: string
}

/**
 * DescribeTypeInstances返回参数结构体
 */
export interface DescribeTypeInstancesResponse {
  /**
   * <p>返回的结果</p>
   */
  Result?: InstanceResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyConnectResource请求参数结构体
 */
export interface ModifyConnectResourceRequest {
  /**
   * <p>连接源的Id</p>
   */
  ResourceId: string
  /**
   * <p>连接源名称，为空时不修改</p>
   */
  ResourceName?: string
  /**
   * <p>连接源描述，为空时不修改</p>
   */
  Description?: string
  /**
   * <p>连接源类型，修改数据源参数时，需要与原Type相同，否则编辑数据源无效</p>
   */
  Type?: string
  /**
   * <p>Dts配置，Type为DTS时必填</p>
   */
  DtsConnectParam?: DtsModifyConnectParam
  /**
   * <p>MongoDB配置，Type为MONGODB时必填</p>
   */
  MongoDBConnectParam?: MongoDBModifyConnectParam
  /**
   * <p>Es配置，Type为ES时必填</p>
   */
  EsConnectParam?: EsModifyConnectParam
  /**
   * <p>ClickHouse配置，Type为CLICKHOUSE时必填</p>
   */
  ClickHouseConnectParam?: ClickHouseModifyConnectParam
  /**
   * <p>MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时必填</p>
   */
  MySQLConnectParam?: MySQLModifyConnectParam
  /**
   * <p>PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时必填</p>
   */
  PostgreSQLConnectParam?: PostgreSQLModifyConnectParam
  /**
   * <p>MariaDB配置，Type为MARIADB时必填</p>
   */
  MariaDBConnectParam?: MariaDBModifyConnectParam
  /**
   * <p>SQLServer配置，Type为SQLSERVER时必填</p>
   */
  SQLServerConnectParam?: SQLServerModifyConnectParam
  /**
   * <p>Ctsdb配置，Type为CTSDB</p>
   */
  CtsdbConnectParam?: CtsdbModifyConnectParam
  /**
   * <p>Doris配置，Type为DORIS</p>
   */
  DorisConnectParam?: DorisModifyConnectParam
  /**
   * <p>Kafka配置，Type为 KAFKA 时必填</p>
   */
  KafkaConnectParam?: KafkaConnectParam
  /**
   * <p>MQTT配置，Type为 MQTT 时必填</p>
   */
  MqttConnectParam?: MqttConnectParam
  /**
   * <p>Iceberg配置，Type为ICEBERG时必填</p>
   */
  IcebergConnectParam?: IcebergConnectParam
}

/**
 * SQLServer连接源参数
 */
export interface SQLServerConnectParam {
  /**
   * SQLServer的连接port
   */
  Port: number
  /**
   * SQLServer连接源的用户名
   */
  UserName: string
  /**
   * SQLServer连接源的密码
   */
  Password: string
  /**
   * SQLServer连接源的实例资源
   */
  Resource: string
  /**
   * SQLServer连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * SQLServer连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 是否更新到关联的Dip任务
   */
  IsUpdate?: boolean
}

/**
 * CreateToken请求参数结构体
 */
export interface CreateTokenRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 用户名
   */
  User: string
}

/**
 * Tdw类型入参
 */
export interface TdwParam {
  /**
   * <p>Tdw的bid</p>
   */
  Bid: string
  /**
   * <p>Tdw的tid</p>
   */
  Tid: string
  /**
   * <p>默认true</p>
   */
  IsDomestic?: boolean
  /**
   * <p>TDW地址，默认tl-tdbank-tdmanager.tencent-distribute.com</p>
   */
  TdwHost?: string
  /**
   * <p>TDW端口，默认8099</p>
   */
  TdwPort?: number
}

/**
 * DescribeCvmInfo请求参数结构体
 */
export interface DescribeCvmInfoRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
}

/**
 * 创建CDC 标准版共享集群出参
 */
export interface CdcClusterResponse {
  /**
   * 任务ID
   */
  TaskId?: number
}

/**
 * DescribeTaskStatus返回参数结构体
 */
export interface DescribeTaskStatusResponse {
  /**
   * 返回结果
   */
  Result?: TaskStatusResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeModifyType请求参数结构体
 */
export interface DescribeModifyTypeRequest {
  /**
   * <p>ckafka集群实例Id</p>
   */
  InstanceId: string
  /**
   * <p>升配后的带宽，单位mb</p>
   */
  BandWidth: number
  /**
   * <p>升配后的磁盘，单位G</p>
   */
  DiskSize: number
  /**
   * <p>磁盘类型，例如 CLOUD_PREMIUM</p>
   */
  DiskType: string
  /**
   * <p>分区数量</p>
   */
  Partition: number
  /**
   * <p>topic数量</p>
   */
  Topic: number
  /**
   * <p>实例类型例如 sp_ckafka_profession</p>
   */
  Type: string
  /**
   * <p>变配入口</p>
   */
  ModifyEntry?: string
  /**
   * <p>是否可用区变更  false: 非可用区变更  true: 可用区变更  默认false</p>
   */
  ModifyZone?: boolean
}

/**
 * CreateUser返回参数结构体
 */
export interface CreateUserResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 主题占用Broker磁盘大小
 */
export interface BrokerTopicData {
  /**
   * 主题名称
   */
  TopicName?: string
  /**
   * 主题Id
   */
  TopicId?: string
  /**
   * 主题占用Broker 容量大小，单位为Bytes。
   */
  DataSize?: number
}

/**
 * 批量解析
 */
export interface BatchAnalyseParam {
  /**
   * ONE_BY_ONE单条输出，MERGE合并输出
   */
  Format: string
}

/**
 * DeleteInstancePost请求参数结构体
 */
export interface DeleteInstancePostRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
}

/**
 * DescribeTopicProduceConnection请求参数结构体
 */
export interface DescribeTopicProduceConnectionRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 主题名，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取。
   */
  TopicName: string
}

/**
 * MariaDB类型入参
 */
export interface MariaDBParam {
  /**
   * MariaDB的数据库名称，"*"为全数据库
   */
  Database: string
  /**
   * MariaDB的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"数据库名.数据表名"的格式进行填写
   */
  Table: string
  /**
   * 该MariaDB在连接管理内的Id
   */
  Resource: string
  /**
   * 复制存量信息(schema_only不复制, initial全量)，默认值initial
   */
  SnapshotMode?: string
  /**
   * 格式：库1.表1:字段1,字段2;库2.表2:字段2，表之间;（分号）隔开，字段之间,（逗号）隔开。不指定的表默认取表的主键
   */
  KeyColumns?: string
  /**
   * 当Table输入的是前缀时，该项值为true，否则为false
   */
  IsTablePrefix?: boolean
  /**
   * 输出格式，DEFAULT、CANAL_1、CANAL_2
   */
  OutputFormat?: string
  /**
   * 如果该值为all，则DDL数据以及DML数据也会写入到选中的topic；若该值为dml，则只有DML数据写入到选中的topic
   */
  IncludeContentChanges?: string
  /**
   * 如果该值为true，且MySQL中"binlog_rows_query_log_events"配置项的值为"ON"，则流入到topic的数据包含原SQL语句；若该值为false，流入到topic的数据不包含原SQL语句
   */
  IncludeQuery?: boolean
  /**
   * 如果该值为 true，则消息中会携带消息结构体对应的schema，如果该值为false则不会携带
   */
  RecordWithSchema?: boolean
}

/**
 * CreateMetaSyncDatahubTask返回参数结构体
 */
export interface CreateMetaSyncDatahubTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateDatahubTaskRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据处理——Value处理参数——截取参数
 */
export interface SubstrParam {
  /**
   * 截取起始位置
   */
  Start: number
  /**
   * 截取截止位置
   */
  End: number
}

/**
 * DescribeTopicSubscribeGroup请求参数结构体
 */
export interface DescribeTopicSubscribeGroupRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>主题名</p>
   */
  TopicName: string
  /**
   * <p>分页时的起始位置</p>
   */
  Offset?: number
  /**
   * <p>分页时的个数</p><p>默认值：20</p>
   */
  Limit?: number
}

/**
 * DeleteGroupSubscribeTopic请求参数结构体
 */
export interface DeleteGroupSubscribeTopicRequest {
  /**
   * <p>ckafka集群实例Id</p>
   */
  InstanceId: string
  /**
   * <p>消费分组名称</p>
   */
  Group: string
  /**
   * <p>主题名</p>
   */
  Topic: string
}

/**
 * Dts修改连接源参数
 */
export interface DtsModifyConnectParam {
  /**
   * Dts实例Id【不支持修改】
   */
  Resource: string
  /**
   * Dts的连接port【不支持修改】
   */
  Port?: number
  /**
   * Dts消费分组的Id
   */
  GroupId?: string
  /**
   * Dts消费分组的账号
   */
  UserName?: string
  /**
   * Dts消费分组的密码
   */
  Password?: string
  /**
   * 是否更新到关联的Datahub任务，默认为true
   */
  IsUpdate?: boolean
  /**
   * Dts订阅的topic【不支持修改】
   */
  Topic?: string
}

/**
 * 实例配置实体
 */
export interface InstanceConfigDO {
  /**
   * 是否自动创建主题
   */
  AutoCreateTopicsEnable?: boolean
  /**
   * 分区数
   */
  DefaultNumPartitions?: number
  /**
   * 默认的复制Factor
   */
  DefaultReplicationFactor?: number
}

/**
 * DeleteAclRule返回参数结构体
 */
export interface DeleteAclRuleResponse {
  /**
   * 返回被删除的规则的ID
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户返回实体
 */
export interface UserResponse {
  /**
   * 符合条件的用户列表
   */
  Users?: Array<User>
  /**
   * 符合条件的总用户数
   */
  TotalCount?: number
}

/**
 * DescribeGroupInfo请求参数结构体
 */
export interface DescribeGroupInfoRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * Kafka 消费分组列表,可通过[DescribeConsumerGroup](https://cloud.tencent.com/document/product/597/40841)接口获取
   */
  GroupList: Array<string>
}

/**
 * 查询连接源列表的返参
 */
export interface DescribeConnectResourcesResp {
  /**
   * 连接源个数
   */
  TotalCount?: number
  /**
   * 连接源数据
   */
  ConnectResourceList?: Array<DescribeConnectResource>
}

/**
 * DescribeDatahubTopics请求参数结构体
 */
export interface DescribeDatahubTopicsRequest {
  /**
   * <p>搜索词</p><p>对Name或TopicName或TopicId字段进行模糊匹配</p>
   */
  SearchWord?: string
  /**
   * <p>本次查询的偏移位置，默认为0</p>
   */
  Offset?: number
  /**
   * <p>本次返回结果的最大个数</p><p>取值范围：[1, 100]</p><p>默认值：20</p>
   */
  Limit?: number
  /**
   * <p>是否从连接查询topic列表</p><p>默认值：false</p>
   */
  QueryFromConnectResource?: boolean
  /**
   * <p>连接的ID</p>
   */
  ConnectResourceId?: string
  /**
   * <p>topic资源表达式</p>
   */
  TopicRegularExpression?: string
}

/**
 * DescribeUser返回参数结构体
 */
export interface DescribeUserResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: UserResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Cos Datahub 任务接入参数
 */
export interface CosParam {
  /**
   * <p>cos 存储桶名称</p>
   */
  BucketName: string
  /**
   * <p>地域代码</p>
   */
  Region: string
  /**
   * <p>对象名称</p>
   */
  ObjectKey?: string
  /**
   * <p>汇聚消息量的大小（单位：MB)</p>
   */
  AggregateBatchSize?: number
  /**
   * <p>汇聚的时间间隔（单位：小时）</p>
   */
  AggregateInterval?: number
  /**
   * <p>消息汇聚后的文件格式（支持csv, json）</p>
   */
  FormatOutputType?: string
  /**
   * <p>转储的对象目录前缀</p>
   */
  ObjectKeyPrefix?: string
  /**
   * <p>根据strptime 时间格式化的分区格式</p>
   */
  DirectoryTimeFormat?: string
  /**
   * <p>时间时区, 默认 UTC+08:00</p><p>参数格式：UTC+08:00</p>
   */
  Timezone?: string
  /**
   * <p>源数据解析格式</p><p>枚举值：</p><ul><li>JSON： JSON格式</li><li>Debezium： Debezium格式</li></ul>
   */
  SourceDataFormat?: string
}

/**
 * 查询kafka的zone信息返回的实体
 */
export interface ZoneResponse {
  /**
   * <p>zone列表</p>
   */
  ZoneList?: Array<ZoneInfo>
  /**
   * <p>最大购买实例个数</p>
   */
  MaxBuyInstanceNum?: number
  /**
   * <p>最大购买带宽 单位Mb/s</p>
   */
  MaxBandwidth?: number
  /**
   * <p>后付费单位价格</p>
   */
  UnitPrice?: Price
  /**
   * <p>后付费消息单价</p>
   */
  MessagePrice?: Price
  /**
   * <p>用户独占集群信息</p>
   */
  ClusterInfo?: Array<ClusterInfo>
  /**
   * <p>购买标准版配置</p>
   */
  Standard?: string
  /**
   * <p>购买标准版S2配置</p>
   */
  StandardS2?: string
  /**
   * <p>购买专业版配置</p>
   */
  Profession?: string
  /**
   * <p>购买物理独占版配置</p>
   */
  Physical?: string
  /**
   * <p>公网带宽 最小3Mbps  最大999Mbps 仅专业版支持填写   已废弃,无实际意义</p>
   */
  PublicNetwork?: string
  /**
   * <p>公网带宽配置</p>
   */
  PublicNetworkLimit?: string
  /**
   * <p>请求Id</p>
   */
  RequestId?: string
  /**
   * <p>分页offset</p>
   */
  Offset?: number
  /**
   * <p>分页limit</p>
   */
  Limit?: number
  /**
   * <p>是否必须录入tag</p>
   */
  ForceCheckTag?: boolean
}

/**
 * DescribeThrottleRules返回参数结构体
 */
export interface DescribeThrottleRulesResponse {
  /**
   * <p>返回信息</p>
   */
  Result?: ThrottleRuleResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteInstancePre请求参数结构体
 */
export interface DeleteInstancePreRequest {
  /**
   * <p>ckafka集群实例Id，可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
}

/**
 * ClickHouse的Schema
 */
export interface ClickHouseSchema {
  /**
   * 表的列名
   */
  ColumnName: string
  /**
   * 该列对应的jsonKey名
   */
  JsonKey: string
  /**
   * 表列项的类型
   */
  Type: string
  /**
   * 列项是否允许为空
   */
  AllowNull: boolean
}

/**
 * 消费组主题对象
 */
export interface ConsumerGroupTopic {
  /**
   * 主题ID
   */
  TopicId?: string
  /**
   * 主题名称
   */
  TopicName?: string
}

/**
 * 数据处理参数
 */
export interface TransformsParam {
  /**
   * 原始数据
   */
  Content: string
  /**
   * 处理链
   */
  FieldChain: Array<FieldParam>
  /**
   * 过滤器
   */
  FilterParam?: Array<FilterMapParam>
  /**
   * 失败处理
   */
  FailureParam?: FailureParam
  /**
   * 测试结果
   */
  Result?: string
  /**
   * 数据来源
   */
  SourceType?: string
  /**
   * 输出格式，JSON，ROW，默认为JSON
   */
  OutputFormat?: string
  /**
   * 输出格式为ROW必填
   */
  RowParam?: RowParam
  /**
   * 是否保留数据源Topic元数据信息（源Topic、Partition、Offset），默认为false
   */
  KeepMetadata?: boolean
  /**
   * 数组解析
   */
  BatchAnalyse?: BatchAnalyseParam
}

/**
 * PauseDatahubTask请求参数结构体
 */
export interface PauseDatahubTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
}

/**
 * DescribeInstances请求参数结构体
 */
export interface DescribeInstancesRequest {
  /**
   * <p>（查询条件）按照ckafka集群实例Id过滤</p>
   */
  InstanceId?: string
  /**
   * <p>搜索词   ex:（查询条件）按照实例名称过滤，支持模糊查询</p>
   */
  SearchWord?: string
  /**
   * <p>（查询条件）实例的状态 不填默认返回全部</p><p>枚举值：</p><ul><li>-1： 创建失败</li><li>0： 创建中</li><li>1： 运行中</li><li>2： 删除中</li><li>3： 已删除</li><li>4： 删除失败</li><li>5： 隔离中</li><li>7： 升级中</li></ul>
   */
  Status?: Array<number | bigint>
  /**
   * <p>偏移量，不填默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，不填则默认10，最大值100</p>
   */
  Limit?: number
  /**
   * <p>已废弃。匹配标签key值。</p>
   * @deprecated
   */
  TagKey?: string
  /**
   * <p>（查询条件）私有网络Id</p>
   */
  VpcId?: string
}

/**
 * DescribeCkafkaZone返回参数结构体
 */
export interface DescribeCkafkaZoneResponse {
  /**
   * 查询结果复杂对象实体
   */
  Result?: ZoneResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyInstancePre返回参数结构体
 */
export interface ModifyInstancePreResponse {
  /**
   * <p>变更预付费实例配置返回结构</p>
   */
  Result?: CreateInstancePreResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateUser请求参数结构体
 */
export interface CreateUserRequest {
  /**
   * <p>ckafka集群实例Id，可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>用户名称</p>
   */
  Name: string
  /**
   * <p>用户密码</p>
   */
  Password?: string
}

/**
 * 主题属性返回结果实体
 */
export interface TopicAttributesResponse {
  /**
   * 主题 ID
   */
  TopicId?: string
  /**
   * 创建时间的秒级时间戳
   */
  CreateTime?: number
  /**
   * 主题备注
   */
  Note?: string
  /**
   * 分区个数
   */
  PartitionNum?: number
  /**
   * IP 白名单开关，1：打开； 0：关闭
   */
  EnableWhiteList?: number
  /**
   * IP 白名单列表
   */
  IpWhiteList?: Array<string>
  /**
   * topic 配置数组
   */
  Config?: Config
  /**
   * 分区详情
   */
  Partitions?: Array<TopicPartitionDO>
  /**
   * ACL预设策略开关，1：打开； 0：关闭
   */
  EnableAclRule?: number
  /**
   * 预设策略列表
   */
  AclRuleList?: Array<AclRule>
  /**
   * topic 限流策略
   */
  QuotaConfig?: InstanceQuotaConfigResp
  /**
   * 副本数
   */
  ReplicaNum?: number
}

/**
 * 实例购买付费参数
 */
export interface InstanceChargeParam {
  /**
   * 实例付费类型: PREPAID(包年包月), POSTPAID_BY_HOUR(按量付费)
   */
  InstanceChargeType?: string
  /**
   * 购买时长: 包年包月时需要填写, 按量计费无需填写
   */
  InstanceChargePeriod?: number
}

/**
 * CreateInstancePre返回参数结构体
 */
export interface CreateInstancePreResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateInstancePreResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CheckCdcCluster请求参数结构体
 */
export interface CheckCdcClusterRequest {
  /**
   * 任务ID
   */
  TaskId: number
}

/**
 * CVM和IP信息
 */
export interface CvmAndIpInfo {
  /**
   * ckafka集群实例Id
   */
  CkafkaInstanceId?: string
  /**
   * CVM实例ID(ins-test )或POD IP(10.0.0.30)
   */
  InstanceId?: string
  /**
   * IP地址
   */
  Ip?: string
}

/**
 * topic 生产消息数据，消费者数据
 */
export interface TopicFlowRankingResult {
  /**
   * Topic 流量数组
   */
  TopicFlow?: Array<TopicFlowRanking>
  /**
   * 消费者组消费速度排行速度
   */
  ConsumeSpeed?: Array<ConsumerGroupSpeed>
  /**
   * Topic 消息堆积/占用磁盘排行
   */
  TopicMessageHeap?: Array<TopicMessageHeapRanking>
  /**
   * Broker Ip 列表
   */
  BrokerIp?: Array<string>
  /**
   * 单个broker 节点 Topic占用的数据大小
   */
  BrokerTopicData?: Array<BrokerTopicData>
  /**
   * 单个Broker 节点Topic 流量的大小(单位MB)
   */
  BrokerTopicFlowData?: Array<BrokerTopicFlowData>
}

/**
 * InstanceScalingDown返回参数结构体
 */
export interface InstanceScalingDownResponse {
  /**
   * 返回结果
   */
  Result?: ScalingDownResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRoute请求参数结构体
 */
export interface DescribeRouteRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>路由Id</p>
   */
  RouteId?: number
  /**
   * <p>是否显示主路由，true时会在返回原路由列表的基础上,再额外展示实例创建时的主路由信息(且不被InternalFlag/UsedFor等参数过滤影响)</p>
   */
  MainRouteFlag?: boolean
}

/**
 * CreatePostPaidInstance返回参数结构体
 */
export interface CreatePostPaidInstanceResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateInstancePostResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据处理——Value处理参数
 */
export interface ValueParam {
  /**
   * 处理模式，REPLACE替换，SUBSTR截取，DATE日期转换，TRIM去除前后空格，REGEX_REPLACE正则替换，URL_DECODE，LOWERCASE转换为小写
   */
  Type: string
  /**
   * 替换，TYPE=REPLACE时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  Replace?: ReplaceParam
  /**
   * 截取，TYPE=SUBSTR时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  Substr?: SubstrParam
  /**
   * 时间转换，TYPE=DATE时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  Date?: DateParam
  /**
   * 正则替换，TYPE=REGEX_REPLACE时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  RegexReplace?: RegexReplaceParam
  /**
   * 值支持一拆多，TYPE=SPLIT时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  Split?: SplitParam
  /**
   * key-value二次解析，TYPE=KV时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  KV?: KVParam
  /**
   * 处理结果
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: string
  /**
   * JsonPath替换，TYPE=JSON_PATH_REPLACE时必传
注意：此字段可能返回 null，表示取不到有效值。
   */
  JsonPathReplace?: JsonPathReplaceParam
  /**
   * Url解析
注意：此字段可能返回 null，表示取不到有效值。
   */
  UrlDecode?: UrlDecodeParam
  /**
   * 小写字符解析
注意：此字段可能返回 null，表示取不到有效值。
   */
  Lowercase?: LowercaseParam
}

/**
 * 小写字符解析
 */
export type LowercaseParam = null

/**
 * DescribeAccessPolicy返回参数结构体
 */
export interface DescribeAccessPolicyResponse {
  /**
   * <p>实例公网IP白名单配置列表</p>
   */
  Result?: ExternalAccessInfoWrapper
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Datahub请求的taskid
 */
export interface DatahubTaskIdRes {
  /**
   * <p>任务id</p>
   */
  TaskId?: string
  /**
   * <p>DatahubId</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DatahubId?: string
}

/**
 * DescribeRoute返回参数结构体
 */
export interface DescribeRouteResponse {
  /**
   * <p>返回的路由信息结果集</p>
   */
  Result?: RouteResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyDatahubTopic返回参数结构体
 */
export interface ModifyDatahubTopicResponse {
  /**
   * <p>返回结果集</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * PostgreSQL类型入参
 */
export interface PostgreSQLParam {
  /**
   * PostgreSQL的数据库名称
   */
  Database: string
  /**
   * PostgreSQL的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"Schema名.数据表名"的格式进行填写，需要填入正则表达式时，格式为"Schema名\\.数据表名"
   */
  Table: string
  /**
   * 该PostgreSQL在连接管理内的Id
   */
  Resource: string
  /**
   * 插件名(decoderbufs/pgoutput)，默认为decoderbufs
   */
  PluginName: string
  /**
   * 复制存量信息(never增量, initial全量)，默认为initial
   */
  SnapshotMode?: string
  /**
   * 上游数据格式(JSON/Debezium), 当数据库同步模式为默认字段匹配时,必填
   */
  DataFormat?: string
  /**
   * "INSERT" 表示使用 Insert 模式插入，"UPSERT" 表示使用 Upsert 模式插入
   */
  DataTargetInsertMode?: string
  /**
   * 当 "DataInsertMode"="UPSERT" 时，传入当前 upsert 时依赖的主键
   */
  DataTargetPrimaryKeyField?: string
  /**
   * 表与消息间的映射关系
   */
  DataTargetRecordMapping?: Array<RecordMapping>
  /**
   * 是否抛弃解析失败的消息，默认为true
   */
  DropInvalidMessage?: boolean
  /**
   * 输入的table是否为正则表达式
   */
  IsTableRegular?: boolean
  /**
   * 格式：库1.表1:字段1,字段2;库2.表2:字段2，表之间;（分号）隔开，字段之间,（逗号）隔开。不指定的表默认取表的主键
   */
  KeyColumns?: string
  /**
   * 如果该值为 true，则消息中会携带消息结构体对应的schema，如果该值为false则不会携带
   */
  RecordWithSchema?: boolean
}

/**
 * Ctsdb类型入参
 */
export interface CtsdbParam {
  /**
   * 连接管理实例资源
   */
  Resource?: string
  /**
   * Ctsdb的metric
   */
  CtsdbMetric?: string
}

/**
 * CreateTopicIpWhiteList请求参数结构体
 */
export interface CreateTopicIpWhiteListRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 主题名称，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取
   */
  TopicName: string
  /**
   * ip白名单列表，最大值为512，即最大允许传入512个ip。
   */
  IpWhiteList: Array<string>
}

/**
 * MariaDB连接源参数
 */
export interface MariaDBConnectParam {
  /**
   * MariaDB的连接port
   */
  Port: number
  /**
   * MariaDB连接源的用户名
   */
  UserName: string
  /**
   * MariaDB连接源的密码
   */
  Password: string
  /**
   * MariaDB连接源的实例资源
   */
  Resource: string
  /**
   * MariaDB连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * MariaDB连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
}

/**
 * ResumeDatahubTask返回参数结构体
 */
export interface ResumeDatahubTaskResponse {
  /**
   * <p>任务id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Result?: DatahubTaskIdRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyTopicAttributes请求参数结构体
 */
export interface ModifyTopicAttributesRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>主题名</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40847">DescribeTopic</a></p>
   */
  TopicName: string
  /**
   * <p>主题备注</p><p>入参限制：不超过64个字符</p><p>默认值：&quot;&quot;</p>
   */
  Note?: string
  /**
   * <p>IP 白名单开关，1：打开；0：关闭。</p>
   */
  EnableWhiteList?: number
  /**
   * <p>最小同步副本数</p><p>默认值：1</p><p>最小值为1</p>
   */
  MinInsyncReplicas?: number
  /**
   * <p>是否允许未同步的副本选为leader</p><p>枚举值：</p><ul><li>0： 不允许</li><li>1： 允许</li></ul><p>默认值：0</p>
   */
  UncleanLeaderElectionEnable?: number
  /**
   * <p>Segment分片滚动的时长</p><p>取值范围：[86400000, 31536000000]</p><p>单位：毫秒</p><p>默认值：86400000</p><p>最小值为86400000ms（1天）</p>
   */
  RetentionMs?: number
  /**
   * <p>主题消息最大值</p><p>取值范围：[1024, 12582912]</p><p>单位：Bytes</p>
   */
  MaxMessageBytes?: number
  /**
   * <p>Segment 分片滚动的时长</p><p>单位：毫秒</p><p>最小值为86400000ms（1天）</p>
   */
  SegmentMs?: number
  /**
   * <p>消息删除策略，可以选择delete 或者compact</p><p>枚举值：</p><ul><li>delete： 按保留时间/大小删除旧消息</li><li>compact： 日志压缩，按 Key 保留最新值</li></ul>
   */
  CleanUpPolicy?: string
  /**
   * <p>Ip白名单列表，配额限制，enableWhileList=1时必选</p>
   */
  IpWhiteList?: Array<string>
  /**
   * <p>预设ACL规则, 1:打开  0:关闭，默认不打开</p>
   */
  EnableAclRule?: number
  /**
   * <p>ACL规则名</p>
   */
  AclRuleName?: string
  /**
   * <p>可选, 保留文件大小</p><p>取值范围：[1073741824, 1099511627776]</p><p>单位：Bytes</p>
   */
  RetentionBytes?: number
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>生产限流，单位 MB/s；设置为-1，则生产不限流</p>
   */
  QuotaProducerByteRate?: number
  /**
   * <p>消费限流，单位 MB/s；设置为-1，则消费不限流</p>
   */
  QuotaConsumerByteRate?: number
  /**
   * <p>topic副本数  最小值 1,最大值 3</p>
   */
  ReplicaNum?: number
  /**
   * <p>消息保存的时间类型：CreateTime/LogAppendTime</p>
   */
  LogMsgTimestampType?: string
}

/**
 * CreateInstancePre请求参数结构体
 */
export interface CreateInstancePreRequest {
  /**
   * <p>ckafka集群实例Name，是一个不超过 128 个字符的任意字符串。</p>
   */
  InstanceName: string
  /**
   * <p>可用区。当购买多可用区实例时，当前参数为主可用区。  <a href="https://cloud.tencent.com/document/product/597/55246">查看可用区</a></p>
   */
  ZoneId: number
  /**
   * <p>预付费购买时长，例如 &quot;1m&quot;,就是一个月,取值范围 1m~36m</p>
   */
  Period: string
  /**
   * <p>国际站标准版实例规格。目前只有国际站标准版使用当前字段区分规格，国内站标准版使用峰值带宽区分规格。除了国际站标准版外的所有实例填写 1 即可。国际站标准版实例：入门型(general)]填写1；[标准型(standard)]填写2；[进阶型(advanced)]填写3；[容量型(capacity)]填写4；[高阶型1(specialized-1)]填写5；[高阶型2(specialized-2)]填写6；[高阶型3(specialized-3)]填写7；[高阶型4(specialized-4)]填写8。</p>
   */
  InstanceType: number
  /**
   * <p>私有网络Id</p>
   */
  VpcId: string
  /**
   * <p>子网id</p>
   */
  SubnetId: string
  /**
   * <p>可选。实例日志的最长保留时间，单位分钟，不填默认为1440（1天），可设置范围为1分钟到90天。</p>
   */
  MsgRetentionTime?: number
  /**
   * <p>创建实例时可以选择集群Id, 该入参表示集群Id</p>
   */
  ClusterId?: number
  /**
   * <p>预付费自动续费标记，0表示默认状态(用户未设置，即初始状态)， 1表示自动续费，2表示明确不自动续费(用户设置)</p>
   */
  RenewFlag?: number
  /**
   * <p>CKafka版本号[2.4.1, 2.4.2, 2.8.1, 3.2.3, 3.9.2], 默认取值是2.4.1。2.4.1 与 2.4.2 属于同一个版本，传任意一个均可。</p>
   */
  KafkaVersion?: string
  /**
   * <p>实例类型: [标准版实例]填写 &quot;standard&quot; (默认), [专业版实例]填写 &quot;profession&quot;,[高级版实例]填写&quot;premium&quot;</p>
   */
  SpecificationsType?: string
  /**
   * <p>磁盘大小，如果跟控制台规格配比不相符，则无法创建成功。默认取值为500，步长设置为100。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122562</p>
   */
  DiskSize?: number
  /**
   * <p>实例带宽,默认值为40，单位MB/s; 最小值:20MB/s, 高级版最大值:360MB/s,专业版最大值:100000MB/s  标准版固定带宽规格: 40MB/s, 100MB/s, 150MB/s。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/11745</p>
   */
  BandWidth?: number
  /**
   * <p>分区大小，如果跟控制台规格配比不相符，则无法创建成功。默认值为800，步长为100。可以通过以下链接查看计费规格：https://cloud.tencent.com/document/product/597/122563</p>
   */
  Partition?: number
  /**
   * <p>标签</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>专业版/高级版实例磁盘类型，标准版实例不需要填写。</p><p>枚举值：</p><ul><li>CLOUD_SSD： SSD云硬盘</li><li>CLOUD_PREMIUM： 高性能云硬盘</li></ul><p>默认值：CLOUD_PREMIUM</p>
   */
  DiskType?: string
  /**
   * <p>是否创建跨可用区实例，当前参数为 true 时，zoneIds必填</p>
   */
  MultiZoneFlag?: boolean
  /**
   * <p>可用区列表，购买多可用区实例时为必填项</p>
   */
  ZoneIds?: Array<number | bigint>
  /**
   * <p>公网带宽大小，单位 Mbps。默认是没有加上免费 3Mbps 带宽。例如总共需要 3Mbps 公网带宽，此处传 0；总共需要 6Mbps 公网带宽，此处传 3。默认值为 0。需要保证传入参数为 3 的整数倍</p>
   */
  PublicNetworkMonthly?: number
  /**
   * <p>购买实例数量。非必填，默认值为 1。当传入该参数时，会创建多个 instanceName 加后缀区分的实例</p>
   */
  InstanceNum?: number
  /**
   * <p>是否自动选择代金券:1-是;0否。默认为0</p>
   */
  AutoVoucher?: number
  /**
   * <p>弹性带宽开关 0不开启  1开启（0默认）</p>
   */
  ElasticBandwidthSwitch?: number
  /**
   * <p>自定义证书Id,仅当SpecificationsType为profession时生效,支持自定义证书能力</p><p>可通过<a href="https://cloud.tencent.com/document/product/400/41673">DescribeCertificateDetail</a>接口获取</p>
   */
  CustomSSLCertId?: string
  /**
   * <p>弹性存储开关</p><p>枚举值：</p><ul><li>0： 关闭</li><li>1： 开启</li></ul><p>默认值：0</p>
   */
  StoreQuantityType?: number
}

/**
 * DeleteTopic返回参数结构体
 */
export interface DeleteTopicResponse {
  /**
   * <p>返回的结果集</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 返回连接源的Id
 */
export interface ConnectResourceResourceIdResp {
  /**
   * 连接源的Id
   */
  ResourceId?: string
}

/**
 * 购买硬盘参数
 */
export interface InquiryDiskParam {
  /**
   * 购买硬盘类型: SSD(SSD), CLOUD_SSD(SSD云硬盘), CLOUD_PREMIUM(高性能云硬盘), CLOUD_BASIC(云盘)
   */
  DiskType?: string
  /**
   * 购买硬盘大小: 单位GB
   */
  DiskSize?: number
}

/**
 * PostgreSQL连接源参数
 */
export interface PostgreSQLConnectParam {
  /**
   * PostgreSQL的连接port
   */
  Port: number
  /**
   * PostgreSQL连接源的用户名
   */
  UserName: string
  /**
   * PostgreSQL连接源的密码
   */
  Password: string
  /**
   * PostgreSQL连接源的实例资源
   */
  Resource: string
  /**
   * PostgreSQL连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * PostgreSQL连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 当type为TDSQL_C_POSTGRESQL时，必填
   */
  ClusterId?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
  /**
   * PostgreSQL连接源是否为自建集群
   */
  SelfBuilt?: boolean
}

/**
 * MySQL修改连接源参数
 */
export interface MySQLModifyConnectParam {
  /**
   * MySQL连接源的实例资源【不支持修改】
   */
  Resource: string
  /**
   * MySQL的连接port【不支持修改】
   */
  Port?: number
  /**
   * MySQL连接源的实例vip【不支持修改】
   */
  ServiceVip?: string
  /**
   * MySQL连接源的vpcId【不支持修改】
   */
  UniqVpcId?: string
  /**
   * MySQL连接源的用户名
   */
  UserName?: string
  /**
   * MySQL连接源的密码
   */
  Password?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
  /**
   * 当type为TDSQL_C_MYSQL时
   */
  ClusterId?: string
  /**
   * 是否是自建的集群
   */
  SelfBuilt?: boolean
}

/**
 * SQLServer类型入参
 */
export interface SQLServerParam {
  /**
   * SQLServer的数据库名称
   */
  Database: string
  /**
   * SQLServer的数据表名称，"*"为所监听的所有数据库中的非系统表，可以","间隔，监听多个数据表，但数据表需要以"数据库名.数据表名"的格式进行填写
   */
  Table: string
  /**
   * 该SQLServer在连接管理内的Id
   */
  Resource: string
  /**
   * 复制存量信息(schema_only增量, initial全量)，默认为initial
   */
  SnapshotMode?: string
}

/**
 * 数据处理——Value处理参数——替换参数
 */
export interface ReplaceParam {
  /**
   * 被替换值
   */
  OldValue: string
  /**
   * 替换值
   */
  NewValue: string
}

/**
 * BatchCreateAcl请求参数结构体
 */
export interface BatchCreateAclRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * Acl资源类型，(2:TOPIC）
   */
  ResourceType: number
  /**
   * 资源列表数组，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取。
   */
  ResourceNames: Array<string>
  /**
   * 设置的ACL规则列表，可通过[DescribeAclRule](https://cloud.tencent.com/document/product/597/89217)接口获取。
   */
  RuleList: Array<AclRuleInfo>
}

/**
 * ResumeDatahubTask请求参数结构体
 */
export interface ResumeDatahubTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
}

/**
 * DescribeConnectResources请求参数结构体
 */
export interface DescribeConnectResourcesRequest {
  /**
   * <p>连接源类型</p>
   */
  Type?: string
  /**
   * <p>连接源名称的关键字查询,支持模糊匹配</p>
   */
  SearchWord?: string
  /**
   * <p>分页偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认为20，最大值为1000 (超过1000,则限制为1000)</p>
   */
  Limit?: number
  /**
   * <p>连接源的关键字查询, 根据地域查询本地域内连接管理列表中的连接(仅支持包含region输入的连接源)</p>
   */
  ResourceRegion?: string
  /**
   * <p>自建连接过滤标识 true:过滤自建连接 false:不过滤自建连接</p>
   */
  SelfBuilt?: boolean
}

/**
 * CreatePartition请求参数结构体
 */
export interface CreatePartitionRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 主题名称，可通过[DescribeTopic](https://cloud.tencent.com/document/product/597/40847)接口获取
   */
  TopicName: string
  /**
   * 主题分区个数，传入参数为修改后的分区数，而不是增加的分区数，因此传入参数需要大于当前主题分区个数。
   */
  PartitionNum: number
}

/**
 * 删除实例返回任务
 */
export interface InstanceDeleteResponse {
  /**
   * 删除实例返回的任务Id
   */
  FlowId?: number
}

/**
 * DescribeInstanceAttributes请求参数结构体
 */
export interface DescribeInstanceAttributesRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
}

/**
 * 存储着分配给该消费者的 partition 信息
 */
export interface Assignment {
  /**
   * assingment版本信息
   */
  Version?: number
  /**
   * topic信息列表
   */
  Topics?: Array<GroupInfoTopics>
}

/**
 * iceberg数据
 */
export interface IcebergDatabaseInfo {
  /**
   * <p>数据库名</p>
   */
  Name?: string
  /**
   * <p>表名称</p>
   */
  Tables?: Array<string>
}

/**
 * Url解析
 */
export interface UrlDecodeParam {
  /**
   * 编码
   */
  CharsetName?: string
}

/**
 * CancelAuthorizationToken返回参数结构体
 */
export interface CancelAuthorizationTokenResponse {
  /**
   * 0 成功 非0 失败
   */
  Result?: number
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * MySQL连接源参数
 */
export interface MySQLConnectParam {
  /**
   * MySQL的连接port
   */
  Port: number
  /**
   * MySQL连接源的用户名
   */
  UserName: string
  /**
   * MySQL连接源的密码
   */
  Password: string
  /**
   * MySQL连接源的实例资源
   */
  Resource: string
  /**
   * MySQL连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * MySQL连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 是否更新到关联的Datahub任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsUpdate?: boolean
  /**
   * 当type为TDSQL_C_MYSQL时，必填
   */
  ClusterId?: string
  /**
   * Mysql 连接源是否为自建集群
   */
  SelfBuilt?: boolean
}

/**
 * CreateRoute请求参数结构体
 */
export interface CreateRouteRequest {
  /**
   * <p>ckafka集群实例id,可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>路由网络类型(3:vpc路由;7:内部支撑路由;1:公网路由)</p>
   */
  VipType: number
  /**
   * <p>vpc网络Id,当vipType为3时必填</p>
   */
  VpcId?: string
  /**
   * <p>vpc子网id,当vipType为3时必填</p>
   */
  SubnetId?: string
  /**
   * <p>访问类型：0-plaintext；1-sasl_plaintext；3-sasl_ssl; 4-sasl_scram_sha_256; 5-sasl_scram_sha_512  默认为0<br>vipType=3,支持 0,1,3,4,5<br>vipType=7,支持0,1,3<br>vipType=1,支持1,3</p>
   */
  AccessType?: number
  /**
   * <p>是否需要权限管理,该字段已废弃</p>
   */
  AuthFlag?: number
  /**
   * <p>调用方appId</p>
   */
  CallerAppid?: number
  /**
   * <p>公网带宽,公网路由必传,且是3的倍数,无默认值</p>
   */
  PublicNetwork?: number
  /**
   * <p>vip地址</p>
   */
  Ip?: string
  /**
   * <p>备注信息</p>
   */
  Note?: string
  /**
   * <p>关联安全组有序列表</p>
   */
  SecurityGroupIds?: Array<string>
  /**
   * <p>公网路由IP白名单预设配置</p><p>入参限制：vipType=1</p>
   */
  IpWhitelist?: Array<IpWhitelistDTO>
}

/**
 * SQLServer修改连接源参数
 */
export interface SQLServerModifyConnectParam {
  /**
   * SQLServer连接源的实例资源【不支持修改】
   */
  Resource: string
  /**
   * SQLServer的连接port【不支持修改】
   */
  Port?: number
  /**
   * SQLServer连接源的实例vip【不支持修改】
   */
  ServiceVip?: string
  /**
   * SQLServer连接源的vpcId【不支持修改】
   */
  UniqVpcId?: string
  /**
   * SQLServer连接源的用户名
   */
  UserName?: string
  /**
   * SQLServer连接源的密码
   */
  Password?: string
  /**
   * 是否更新到关联的Dip任务
   */
  IsUpdate?: boolean
}

/**
 * Datahub资源配置
 */
export interface DatahubResource {
  /**
   * <p>资源类型  type类型如下:<br>KAFKA,<br>EB_ES,<br>EB_COS,<br>EB_CLS,<br>EB_,<br>MONGODB,<br>HTTP,<br>TDW,<br>ES,<br>CLICKHOUSE,<br>DTS,<br>CLS,<br>COS,<br>TOPIC,<br>MYSQL,<br>MQTT,<br>MYSQL_DATA,<br>DORIS,<br>POSTGRESQL,<br>TDSQL_C_POSTGRESQL,<br>TDSQL_POSTGRESQL,<br>WAREHOUSE_POSTGRESQL,<br>TDSQL_C_MYSQL,<br>MARIADB,<br>SQLSERVER,<br>CTSDB,<br>SCF</p>
   */
  Type: string
  /**
   * <p>ckafka配置，Type为KAFKA时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KafkaParam?: KafkaParam
  /**
   * <p>EB配置，Type为EB时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EventBusParam?: EventBusParam
  /**
   * <p>MongoDB配置，Type为MONGODB时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongoDBParam?: MongoDBParam
  /**
   * <p>Es配置，Type为ES时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsParam?: EsParam
  /**
   * <p>Tdw配置，Type为TDW时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TdwParam?: TdwParam
  /**
   * <p>Dts配置，Type为DTS时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DtsParam?: DtsParam
  /**
   * <p>ClickHouse配置，Type为CLICKHOUSE时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClickHouseParam?: ClickHouseParam
  /**
   * <p>Cls配置，Type为CLS时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClsParam?: ClsParam
  /**
   * <p>Cos配置，Type为COS时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CosParam?: CosParam
  /**
   * <p>MySQL配置，Type为MYSQL时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MySQLParam?: MySQLParam
  /**
   * <p>PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgreSQLParam?: PostgreSQLParam
  /**
   * <p>Topic配置，Type为Topic时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  TopicParam?: TopicParam
  /**
   * <p>MariaDB配置，Type为MARIADB时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MariaDBParam?: MariaDBParam
  /**
   * <p>SQLServer配置，Type为SQLSERVER时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SQLServerParam?: SQLServerParam
  /**
   * <p>Ctsdb配置，Type为CTSDB时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CtsdbParam?: CtsdbParam
  /**
   * <p>Scf配置，Type为SCF时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ScfParam?: ScfParam
  /**
   * <p>MQTT配置，Type为 MQTT 时必填</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MqttParam?: MqttParam
  /**
   * <p>IceBerg配置</p>
   */
  IcebergParam?: IcebergParam
}

/**
 * ClickHouse类型入参
 */
export interface ClickHouseParam {
  /**
   * ClickHouse的集群
   */
  Cluster: string
  /**
   * ClickHouse的数据库名
   */
  Database: string
  /**
   * ClickHouse的数据表名
   */
  Table: string
  /**
   * ClickHouse的schema
   */
  Schema: Array<ClickHouseSchema>
  /**
   * 实例资源
   */
  Resource: string
  /**
   * ClickHouse的连接ip
   */
  Ip?: string
  /**
   * ClickHouse的连接port
   */
  Port?: number
  /**
   * ClickHouse的用户名
   */
  UserName?: string
  /**
   * ClickHouse的密码
   */
  Password?: string
  /**
   * 实例vip
   */
  ServiceVip?: string
  /**
   * 实例的vpcId
   */
  UniqVpcId?: string
  /**
   * 是否为自建集群
   */
  SelfBuilt?: boolean
  /**
   * ClickHouse是否抛弃解析失败的消息，默认为true
   */
  DropInvalidMessage?: boolean
  /**
   * ClickHouse 类型，emr-clickhouse : "emr";cdw-clickhouse : "cdwch";自建 : ""
   */
  Type?: string
  /**
   * 当设置成员参数DropInvalidMessageToCls设置为true时,DropInvalidMessage参数失效
   */
  DropCls?: DropCls
  /**
   * 每批次投递到 ClickHouse 表消息数量，默认为 1000 条。
提高该参数值，有利于减少往  ClickHouse 投递的次数，但在错误消息过多及网络不稳定等极端情况下时，可能导致频繁重试影响效率。
   */
  BatchSize?: number
  /**
   * 每次从 topic 中拉取消息大小，默认为 1MB，即至少要从 topic 中批量拉取 1MB 消息，才进行数据投递到 ClickHouse 操作。
提高该参数值，有利于减少往  ClickHouse 投递的次数，但在错误消息过多及网络不稳定等极端情况下时，可能导致频繁重试影响效率。
   */
  ConsumerFetchMinBytes?: number
  /**
   * 每次从 topic 拉取消息最大等待时间，当超过当前最大等待时间时，即使没有拉取到 ConsumerFetchMinBytes 大小，也将进行 ClickHouse 投递操作。
提高该参数值，有利于减少往  ClickHouse 投递的次数，但在错误消息过多及网络不稳定等极端情况下时，可能导致频繁重试影响效率。
   */
  ConsumerFetchMaxWaitMs?: number
}

/**
 * 预付费实例相关接口返回结构
 */
export interface CreateInstancePreResp {
  /**
   * 返回的code，0为正常，非0为错误
   */
  ReturnCode?: string
  /**
   * 成功消息
   */
  ReturnMessage?: string
  /**
   * 操作型返回的Data数据
   */
  Data?: CreateInstancePreData
  /**
   * 删除时间。目前该参数字段已废弃，将会在未来被删除
注意：此字段可能返回 null，表示取不到有效值。
   * @deprecated
   */
  DeleteRouteTimestamp?: string
}

/**
 * ClickHouse修改连接源参数
 */
export interface ClickHouseModifyConnectParam {
  /**
   * ClickHouse连接源的实例资源【不支持修改】
   */
  Resource: string
  /**
   * ClickHouse的连接port【不支持修改】
   */
  Port?: number
  /**
   * ClickHouse连接源的实例vip【不支持修改】
   */
  ServiceVip?: string
  /**
   * ClickHouse连接源的vpcId【不支持修改】
   */
  UniqVpcId?: string
  /**
   * ClickHouse连接源的用户名
   */
  UserName?: string
  /**
   * ClickHouse连接源的密码
   */
  Password?: string
  /**
   * ClickHouse连接源是否为自建集群【不支持修改】
   */
  SelfBuilt?: boolean
  /**
   * 是否更新到关联的Datahub任务，默认为true
   */
  IsUpdate?: boolean
}

/**
 * DescribePrometheus返回参数结构体
 */
export interface DescribePrometheusResponse {
  /**
   * Prometheus监控映射列表
   */
  Result?: Array<PrometheusDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据处理——数据处理参数
 */
export interface SMTParam {
  /**
   * 数据处理KEY
   */
  Key: string
  /**
   * 操作，DATE系统预设-时间戳，CUSTOMIZE自定义，MAPPING映射，JSONPATH
   */
  Operate: string
  /**
   * 数据类型，ORIGINAL原始，STRING，INT64，FLOAT64，BOOLEAN，MAP，ARRAY
   */
  SchemeType: string
  /**
   * 数据处理VALUE
   */
  Value?: string
  /**
   * VALUE处理
   */
  ValueOperate?: ValueParam
  /**
   * 原始VALUE
   */
  OriginalValue?: string
  /**
   * VALUE处理链
   */
  ValueOperates?: Array<ValueParam>
}

/**
 * CheckCdcCluster返回参数结构体
 */
export interface CheckCdcClusterResponse {
  /**
   * 返回结果状态Success
   */
  Result?: string
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatahubTasks请求参数结构体
 */
export interface DescribeDatahubTasksRequest {
  /**
   * <p>返回数量，默认为20，最大值为100 (超过100限制为100)</p>
   */
  Limit?: number
  /**
   * <p>分页偏移量，默认为0</p>
   */
  Offset?: number
  /**
   * <p>过滤条件，按照 TaskName 过滤，支持模糊查询</p>
   */
  SearchWord?: string
  /**
   * <p>转储的目标类型</p>
   */
  TargetType?: string
  /**
   * <p>任务类型，SOURCE数据接入，SINK数据流出</p>
   */
  TaskType?: string
  /**
   * <p>转储的源类型</p>
   */
  SourceType?: string
  /**
   * <p>转储的资源</p>
   */
  Resource?: string
}

/**
 * DescribeTopicFlowRanking请求参数结构体
 */
export interface DescribeTopicFlowRankingRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 排行类别，PRO：Topic生产流量；CON：Topic消费流量
   */
  RankingType: string
  /**
   * 排行起始日期
   */
  BeginDate?: string
  /**
   * 排行结束日期
   */
  EndDate?: string
  /**
   * Broker IP 地址
   */
  BrokerIp?: string
}

/**
 * Doris 连接源参数
 */
export interface DorisConnectParam {
  /**
   * Doris jdbc 负载均衡连接 port，通常映射到 fe 的 9030 端口
   */
  Port: number
  /**
   * Doris 连接源的用户名
   */
  UserName: string
  /**
   * Doris 连接源的密码
   */
  Password: string
  /**
   * Doris 连接源的实例资源
   */
  Resource: string
  /**
   * Doris 连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * Doris 连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 是否更新到关联的Datahub任务
   */
  IsUpdate?: boolean
  /**
   * Doris 连接源是否为自建集群
   */
  SelfBuilt?: boolean
  /**
   * Doris 的 http 负载均衡连接 port，通常映射到 be 的 8040 端口
   */
  BePort?: number
}

/**
 * 返回的topic对象
 */
export interface Topic {
  /**
   * 主题的ID
   */
  TopicId?: string
  /**
   * 主题的名称
   */
  TopicName?: string
  /**
   * 备注
注意：此字段可能返回 null，表示取不到有效值。
   */
  Note?: string
}

/**
 * BatchModifyGroupOffsets返回参数结构体
 */
export interface BatchModifyGroupOffsetsResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDatahubTopic请求参数结构体
 */
export interface CreateDatahubTopicRequest {
  /**
   * <p>名称，字符串长度不超过 128 个字符。必须以当前用户的实际 AppId 和连字符（-）开头，其余部分仅支持字母、数字和连字符（-）。AppId 可通过 GetUserAppId 接口获取。</p>
   */
  Name: string
  /**
   * <p>Partition个数，最大值为500，大于0</p>
   */
  PartitionNum: number
  /**
   * <p>消息保留时间，单位ms，当前最小值为60000ms</p>
   */
  RetentionMs: number
  /**
   * <p>主题备注，是一个不超过 64 个字符的字符串，可以包含字母、数字和横划线(-)。</p>
   */
  Note?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * 后付费实例相关接口返回结构
 */
export interface CreateInstancePostResp {
  /**
   * 返回的code，0为正常，非0为错误
   */
  ReturnCode?: string
  /**
   * 接口返回消息，当接口报错时提示错误信息
   */
  ReturnMessage?: string
  /**
   * 返回的Data数据
   */
  Data?: CreateInstancePostData
}

/**
 * IsolatedInstancePre返回参数结构体
 */
export interface IsolatedInstancePreResponse {
  /**
   * 返回结果
   */
  Result?: CreateInstancePreResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatahubTopic返回参数结构体
 */
export interface DescribeDatahubTopicResponse {
  /**
   * 返回的结果对象
   */
  Result?: DescribeDatahubTopicResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeThrottleRules请求参数结构体
 */
export interface DescribeThrottleRulesRequest {
  /**
   * <p>实例Id</p>
   */
  InstanceId: string
  /**
   * <p>关键字</p>
   */
  SearchWord?: string
  /**
   * <p>返回数量，不填则默认为20，最大值200</p>
   */
  Limit?: number
  /**
   * <p>偏移数，默认为0</p>
   */
  Offset?: number
  /**
   * <p>限流维度</p><p>枚举值：</p><ul><li>1： 实例维度限流</li><li>2： topic维度限流</li></ul><p>默认值：1</p>
   */
  ThrottleDimension?: number
}

/**
 * CreateCdcCluster返回参数结构体
 */
export interface CreateCdcClusterResponse {
  /**
   * 无
   */
  Result?: CdcClusterResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 操作类型返回的Data结构
 */
export interface OperateResponseData {
  /**
   * 流程Id
   */
  FlowId?: number
  /**
   * RouteIdDto
   */
  RouteDTO?: RouteDTO
}

/**
 * 集群信息实体
 */
export interface ClusterInfo {
  /**
   * 集群Id
   */
  ClusterId?: number
  /**
   * 集群名称
   */
  ClusterName?: string
  /**
   * 集群最大磁盘 单位GB
   */
  MaxDiskSize?: number
  /**
   * 集群最大带宽 单位MB/s
   */
  MaxBandWidth?: number
  /**
   * 集群当前可用磁盘  单位GB
   */
  AvailableDiskSize?: number
  /**
   * 集群当前可用带宽 单位MB/s
   */
  AvailableBandWidth?: number
  /**
   * 集群所属可用区，表明集群归属的可用区
   */
  ZoneId?: number
  /**
   * 集群节点所在的可用区，若该集群为跨可用区集群，则包含该集群节点所在的多个可用区。
   */
  ZoneIds?: Array<number | bigint>
}

/**
 * DeleteGroup请求参数结构体
 */
export interface DeleteGroupRequest {
  /**
   * ckafka集群实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取。
   */
  InstanceId: string
  /**
   * 消费组名称，可通过[DescribeConsumerGroup](https://cloud.tencent.com/document/product/597/40841)接口获取。
   */
  Group: string
}

/**
 * CreateThrottleRule返回参数结构体
 */
export interface CreateThrottleRuleResponse {
  /**
   * <p>返回信息</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyThrottleRule返回参数结构体
 */
export interface ModifyThrottleRuleResponse {
  /**
   * 返回信息
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConnectResource请求参数结构体
 */
export interface DescribeConnectResourceRequest {
  /**
   * <p>连接源的Id</p>
   */
  ResourceId: string
}

/**
 * DeleteRoute返回参数结构体
 */
export interface DeleteRouteResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreatePrometheus返回参数结构体
 */
export interface CreatePrometheusResponse {
  /**
   * 打通普罗米修斯
   */
  Result?: PrometheusResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 消费分组主题对象
 */
export interface GroupOffsetTopic {
  /**
   * 主题名称
   */
  Topic?: string
  /**
   * 该主题分区数组，其中每个元素为一个 json object
   */
  Partitions?: Array<GroupOffsetPartition>
}

/**
 * ModifyGroupOffsets返回参数结构体
 */
export interface ModifyGroupOffsetsResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 分区实体
 */
export interface Partition {
  /**
   * 分区ID
   */
  PartitionId?: number
}

/**
 * CreateAcl返回参数结构体
 */
export interface CreateAclResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 数据处理参数
 */
export interface TransformParam {
  /**
   * 解析格式，JSON，DELIMITER分隔符，REGULAR正则提取
   */
  AnalysisFormat: string
  /**
   * 输出格式
   */
  OutputFormat: string
  /**
   * 是否保留解析失败数据
   */
  FailureParam: FailureParam
  /**
   * 原始数据
   */
  Content: string
  /**
   * 数据来源，TOPIC从源topic拉取，CUSTOMIZE自定义
   */
  SourceType: string
  /**
   * 分隔符、正则表达式
   */
  Regex?: string
  /**
   * Map
   */
  MapParam?: Array<MapParam>
  /**
   * 过滤器
   */
  FilterParam?: Array<FilterMapParam>
  /**
   * 测试结果
   */
  Result?: string
  /**
   * 解析结果
   */
  AnalyseResult?: Array<MapParam>
  /**
   * 底层引擎是否使用eb
   */
  UseEventBus?: boolean
}

/**
 * DisassociateRoutesSecurityGroup返回参数结构体
 */
export interface DisassociateRoutesSecurityGroupResponse {
  /**
   * 返回结果
   */
  Result?: SecurityGroupRouteOperateResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyThrottleRule请求参数结构体
 */
export interface ModifyThrottleRuleRequest {
  /**
   * 规则标识
   */
  ThrottleRuleId: number
  /**
   * 实例Id
   */
  InstanceId: string
  /**
   * 消费限流值单位MB/s
   */
  ConsumeThrottle?: number
}

/**
 * DeleteInstancePre返回参数结构体
 */
export interface DeleteInstancePreResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateInstancePreResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * AssociateRoutesSecurityGroup返回参数结构体
 */
export interface AssociateRoutesSecurityGroupResponse {
  /**
   * 返回结果
   */
  Result?: SecurityGroupRouteOperateResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * Datahub Topic 响应
 */
export interface DatahubTopicResp {
  /**
   * 主题名称
   */
  TopicName?: string
  /**
   * 主题Id
   */
  TopicId?: string
}

/**
 * DescribeCvmInfo返回参数结构体
 */
export interface DescribeCvmInfoResponse {
  /**
   * 返回结果
   */
  Result?: ListCvmAndIpInfoRsp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeRegion返回参数结构体
 */
export interface DescribeRegionResponse {
  /**
   * <p>返回地域枚举结果列表</p>
   */
  Result?: Array<Region>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteRouteTriggerTime返回参数结构体
 */
export interface DeleteRouteTriggerTimeResponse {
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 预付费/后付费接口中，订单和 CKafka 实例映射数据结构
 */
export interface DealInstanceDTO {
  /**
   * 订单流水
   */
  DealName?: string
  /**
   * 订单流水对应购买的 CKafka 实例 id 列表
   */
  InstanceIdList?: Array<string>
}

/**
 * 限流规则详情
 */
export interface ThrottleRuleDetail {
  /**
   * <p>限流规则标识</p>
   */
  ThrottleRuleId?: number
  /**
   * <p>限流类型</p><p>枚举值：</p><ul><li>1： 用户/客户端限流</li><li>2： 消费组限流</li><li>3： topic限流</li></ul>
   */
  ThrottleType?: number
  /**
   * <p>客户端id</p>
   */
  ClientId?: string
  /**
   * <p>用户名</p>
   */
  UserName?: string
  /**
   * <p>消费限流值,单位MB/s</p>
   */
  ConsumeThrottle?: number
  /**
   * <p>更新时间</p>
   */
  UpdateTime?: string
  /**
   * <p>topic名称</p>
   */
  TopicName?: string
  /**
   * <p>topicId</p>
   */
  TopicId?: string
}

/**
 * 查询连接源具体数据的返参
 */
export interface DescribeConnectResource {
  /**
   * <p>连接源的Id</p>
   */
  ResourceId?: string
  /**
   * <p>连接源名称</p>
   */
  ResourceName?: string
  /**
   * <p>连接源描述</p>
   */
  Description?: string
  /**
   * <p>连接源类型</p>
   */
  Type?: string
  /**
   * <p>连接源的状态</p>
   */
  Status?: number
  /**
   * <p>连接源的创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>连接源的异常信息</p>
   */
  ErrorMessage?: string
  /**
   * <p>该连接源关联的Datahub任务数</p>
   */
  DatahubTaskCount?: number
  /**
   * <p>连接源的当前所处步骤</p>
   */
  CurrentStep?: string
  /**
   * <p>创建进度百分比</p>
   */
  TaskProgress?: number
  /**
   * <p>步骤列表</p>
   */
  StepList?: Array<string>
  /**
   * <p>Dts配置，Type为DTS时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DtsConnectParam?: DtsConnectParam
  /**
   * <p>MongoDB配置，Type为MONGODB时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MongoDBConnectParam?: MongoDBConnectParam
  /**
   * <p>Es配置，Type为ES时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  EsConnectParam?: EsConnectParam
  /**
   * <p>ClickHouse配置，Type为CLICKHOUSE时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  ClickHouseConnectParam?: ClickHouseConnectParam
  /**
   * <p>MySQL配置，Type为MYSQL或TDSQL_C_MYSQL时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MySQLConnectParam?: MySQLConnectParam
  /**
   * <p>PostgreSQL配置，Type为POSTGRESQL或TDSQL_C_POSTGRESQL时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  PostgreSQLConnectParam?: PostgreSQLConnectParam
  /**
   * <p>MariaDB配置，Type为MARIADB时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MariaDBConnectParam?: MariaDBConnectParam
  /**
   * <p>SQLServer配置，Type为SQLSERVER时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  SQLServerConnectParam?: SQLServerConnectParam
  /**
   * <p>Ctsdb配置，Type为CTSDB时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  CtsdbConnectParam?: CtsdbConnectParam
  /**
   * <p>Doris 配置，Type 为 DORIS 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DorisConnectParam?: DorisConnectParam
  /**
   * <p>Kafka配置，Type 为 KAFKA 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  KafkaConnectParam?: KafkaConnectParam
  /**
   * <p>MQTT配置，Type 为 MQTT 时返回</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  MqttConnectParam?: MqttConnectParam
  /**
   * <p>Iceberg配置，Type为ICEBERG时返回</p>
   */
  IcebergConnectParam?: IcebergConnectParam
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
}

/**
 * DescribeUser请求参数结构体
 */
export interface DescribeUserRequest {
  /**
   * <p>ckafka集群实例Id</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>按照名称过滤</p><p>支持模糊匹配</p>
   */
  SearchWord?: string
  /**
   * <p>偏移量</p>
   */
  Offset?: number
  /**
   * <p>返回数量</p><p>默认值：20</p>
   */
  Limit?: number
}

/**
 * DescribeModifyType返回参数结构体
 */
export interface DescribeModifyTypeResponse {
  /**
   * <p>返回的变配类型结构</p>
   */
  Result?: DescModifyType
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeDatahubTopic请求参数结构体
 */
export interface DescribeDatahubTopicRequest {
  /**
   * 弹性topic名称
   */
  Name: string
}

/**
 * 高级配置对象
 */
export interface Config {
  /**
   * 消息保留时间，单位ms。
   */
  Retention?: number
  /**
   * 最小同步复制数
注意：此字段可能返回 null，表示取不到有效值。
   */
  MinInsyncReplicas?: number
  /**
   * 日志清理模式，默认 delete。
delete：日志按保存时间删除；compact：日志按 key 压缩；compact, delete：日志按 key 压缩且会保存时间删除。
注意：此字段可能返回 null，表示取不到有效值。
   */
  CleanUpPolicy?: string
  /**
   * Segment 分片滚动的时长，单位ms。
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentMs?: number
  /**
   * 0表示 false。 1表示 true。
注意：此字段可能返回 null，表示取不到有效值。
   */
  UncleanLeaderElectionEnable?: number
  /**
   * Segment 分片滚动的字节数，单位bytes
注意：此字段可能返回 null，表示取不到有效值。
   */
  SegmentBytes?: number
  /**
   * 最大消息字节数，单位bytes
注意：此字段可能返回 null，表示取不到有效值。
   */
  MaxMessageBytes?: number
  /**
   * 消息保留文件大小，单位Bytes
注意：此字段可能返回 null，表示取不到有效值。
   */
  RetentionBytes?: number
  /**
   * 消息保存的时间类型，CreateTime表示生产者创建这条消息的时间;LogAppendTime表示broker接收到消息的时间。
注意：此字段可能返回 null，表示取不到有效值。
   */
  LogMsgTimestampType?: string
}

/**
 * ModifyPassword请求参数结构体
 */
export interface ModifyPasswordRequest {
  /**
   * 实例Id，可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 用户名称，可通过[DescribeUser](https://cloud.tencent.com/document/product/597/40855)接口获取。
   */
  Name: string
  /**
   * 用户当前密码
   */
  Password: string
  /**
   * 用户新密码
   */
  PasswordNew: string
}

/**
 * DeleteDatahubTopic请求参数结构体
 */
export interface DeleteDatahubTopicRequest {
  /**
   * Topic名称
   */
  Name: string
}

/**
 * ModifyTopicAttributes返回参数结构体
 */
export interface ModifyTopicAttributesResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConsumerGroup请求参数结构体
 */
export interface DescribeConsumerGroupRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 用户需要查询的group名称。
   */
  GroupName?: string
  /**
   * 用户需要查询的group中的对应的topic名称，如果指定了该参数，而group又未指定则忽略该参数。
   */
  TopicName?: string
  /**
   * 返回消费组的限制数量，最大支持50
   */
  Limit?: number
  /**
   * 消费组列表的起始偏移量
   */
  Offset?: number
}

/**
 * 虚拟IP实体
 */
export interface VipEntity {
  /**
   * 虚拟IP
   */
  Vip?: string
  /**
   * 虚拟端口
   */
  Vport?: string
}

/**
 * DescribeTopicProduceConnection返回参数结构体
 */
export interface DescribeTopicProduceConnectionResponse {
  /**
   * 链接信息返回结果集
   */
  Result?: Array<DescribeConnectInfoResultDTO>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 用户实体
 */
export interface User {
  /**
   * <p>用户id</p>
   */
  UserId?: number
  /**
   * <p>用户名称</p>
   */
  Name?: string
  /**
   * <p>创建时间</p>
   */
  CreateTime?: string
  /**
   * <p>最后更新时间</p>
   */
  UpdateTime?: string
}

/**
 * DeleteDatahubTopic返回参数结构体
 */
export interface DeleteDatahubTopicResponse {
  /**
   * 返回的结果集
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * SendMessage返回参数结构体
 */
export interface SendMessageResponse {
  /**
   * 消息ID列表
   */
  MessageId?: Array<string>
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ModifyRoutineMaintenanceTask返回参数结构体
 */
export interface ModifyRoutineMaintenanceTaskResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DescribeConnectResource返回参数结构体
 */
export interface DescribeConnectResourceResponse {
  /**
   * <p>连接源数据信息</p>
   */
  Result?: DescribeConnectResourceResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * 查询过滤器
>描述键值对过滤器，用于条件过滤查询。例如过滤ID、名称、状态等
> * 若存在多个`Filter`时，`Filter`间的关系为逻辑与（`AND`）关系。
> * 若同一个`Filter`存在多个`Values`，同一`Filter`下`Values`间的关系为逻辑或（`OR`）关系。
>
 */
export interface Filter {
  /**
   * 需要过滤的字段。
   */
  Name: string
  /**
   * 字段的过滤值。
   */
  Values: Array<string>
}

/**
 * DescribeSecurityGroupRoutes请求参数结构体
 */
export interface DescribeSecurityGroupRoutesRequest {
  /**
   * 路由信息
   */
  InstanceRoute?: InstanceRoute
  /**
   * 过滤器
   */
  Filters?: Array<RouteFilter>
  /**
   * 分页Offset,默认0
   */
  Offset?: number
  /**
   * 分页Limit,默认20
   */
  Limit?: number
  /**
   * 关键词,可根据实例id/实例名称/vip模糊搜索
   */
  SearchWord?: string
}

/**
 * ModifyPassword返回参数结构体
 */
export interface ModifyPasswordResponse {
  /**
   * 返回结果
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteGroupSubscribeTopic返回参数结构体
 */
export interface DeleteGroupSubscribeTopicResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * InquireCkafkaPrice返回参数结构体
 */
export interface InquireCkafkaPriceResponse {
  /**
   * 返回结果
   */
  Result?: InquireCkafkaPriceResp
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateSystemMaintenanceTime返回参数结构体
 */
export interface CreateSystemMaintenanceTimeResponse {
  /**
   * <p>返回结果集</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CVM和IP 信息列表
 */
export interface ListCvmAndIpInfoRsp {
  /**
   * cvm和IP 列表
   */
  CvmList?: Array<CvmAndIpInfo>
  /**
   * 实例数据量
   */
  TotalCount?: number
}

/**
 * CreateRoute返回参数结构体
 */
export interface CreateRouteResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteThrottleRule返回参数结构体
 */
export interface DeleteThrottleRuleResponse {
  /**
   * 返回信息
   */
  Result?: JgwOperateResponse
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * DeleteDatahubTask返回参数结构体
 */
export interface DeleteDatahubTaskResponse {
  /**
   * <p>操作结果</p>
   */
  Result?: DatahubTaskIdRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * EventBus配置
 */
export interface EventBusParam {
  /**
   * 资源类型。COS/ES/CLS
   */
  Type: string
  /**
   * 是否为自建集群
   */
  SelfBuilt: boolean
  /**
   * 实例资源
   */
  Resource: string
  /**
   * SCF云函数命名空间
   */
  Namespace?: string
  /**
   * SCF云函数函数名
   */
  FunctionName?: string
  /**
   * SCF云函数版本及别名
   */
  Qualifier?: string
}

/**
 * DescribeTopicFlowRanking返回参数结构体
 */
export interface DescribeTopicFlowRankingResponse {
  /**
   * 流量排行返回结果
   */
  Result?: TopicFlowRankingResult
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * CreateDatahubTask请求参数结构体
 */
export interface CreateDatahubTaskRequest {
  /**
   * <p>任务名称,只能以字母起始,允许包含字母、数字、- 、.  、 下划线且长度不超过64 (、为分割符号规则不包含)</p>
   */
  TaskName: string
  /**
   * <p>任务类型，SOURCE数据接入，SINK数据流出</p>
   */
  TaskType: string
  /**
   * <p>数据源</p>
   */
  SourceResource?: DatahubResource
  /**
   * <p>数据目标</p>
   */
  TargetResource?: DatahubResource
  /**
   * <p>数据处理规则</p>
   */
  TransformParam?: TransformParam
  /**
   * <p>实例连接参数【已废弃】</p>
   * @deprecated
   */
  PrivateLinkParam?: PrivateLinkParam
  /**
   * <p>选择所要绑定的SchemaId</p>
   */
  SchemaId?: string
  /**
   * <p>数据处理规则</p>
   */
  TransformsParam?: TransformsParam
  /**
   * <p>任务Id</p>
   */
  TaskId?: string
  /**
   * <p>标签列表</p>
   */
  Tags?: Array<Tag>
  /**
   * <p>任务描述信息</p>
   */
  Description?: string
}

/**
 * 询价返回参数
 */
export interface InquiryPrice {
  /**
   * 单位原价
   */
  UnitPrice?: number
  /**
   * 折扣单位价格
   */
  UnitPriceDiscount?: number
  /**
   * 合计原价
   */
  OriginalPrice?: number
  /**
   * 折扣合计价格
   */
  DiscountPrice?: number
  /**
   * 折扣(单位是%)
   */
  Discount?: number
  /**
   * 商品数量
   */
  GoodsNum?: number
  /**
   * 付费货币
   */
  Currency?: string
  /**
   * 硬盘专用返回参数
注意：此字段可能返回 null，表示取不到有效值。
   */
  DiskType?: string
  /**
   * 购买时长
   */
  TimeSpan?: number
  /**
   * 购买时长单位("m"按月, "h"按小时)
   */
  TimeUnit?: string
  /**
   * 购买数量
注意：此字段可能返回 null，表示取不到有效值。
   */
  Value?: number
  /**
   * 详细类别的价格
注意：此字段可能返回 null，表示取不到有效值。
   */
  DetailPrices?: InquiryDetailPrice
}

/**
 * ModifyGroupOffsets请求参数结构体
 */
export interface ModifyGroupOffsetsRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 消费分组名称,可通过[DescribeConsumerGroup](https://cloud.tencent.com/document/product/597/40841)接口获取
   */
  Group: string
  /**
   * 重置offset的策略,入参含义 0. 对齐shift-by参数,代表把offset向前或向后移动shift条 1. 对齐参考(by-duration,to-datetime,to-earliest,to-latest),代表把offset移动到指定timestamp的位置 2. 对齐参考(to-offset),代表把offset移动到指定的offset位置
   */
  Strategy: number
  /**
   * 需要重置的主题名列表
   */
  Topics: Array<string>
  /**
   * 当strategy为0时，必须包含该字段，可以大于零代表会把offset向后移动shift条，小于零则将offset向前回溯shift条数。正确重置后新的offset应该是(old_offset + shift)，需要注意的是如果新的offset小于partition的earliest则会设置为earliest，如果大于partition 的latest则会设置为latest
   */
  Shift?: number
  /**
   * 单位ms。当strategy为1时，必须包含该字段，其中-2表示重置offset到最开始的位置，-1表示重置到最新的位置(相当于清空)，其它值则代表指定的时间，会获取topic中指定时间的offset然后进行重置，需要注意的是，如果指定的时间不存在消息，则获取最末尾的offset。
   */
  ShiftTimestamp?: number
  /**
   * 需要重新设置的offset位置。当strategy为2，必须包含该字段。
   */
  Offset?: number
  /**
   * 需要重新设置的partition的列表，如果没有指定Topics参数。则重置全部topics的对应的Partition列表里的partition。指定Topics时则重置指定的topic列表的对应的Partitions列表的partition。
   */
  Partitions?: Array<number | bigint>
}

/**
 * 路由实体对象
 */
export interface Route {
  /**
   * <p>实例接入方式<br>0：PLAINTEXT (明文方式，没有带用户信息老版本及社区版本都支持)<br>1：SASL_PLAINTEXT（明文方式，不过在数据开始时，会通过SASL方式登录鉴权，仅社区版本支持）<br>2：SSL（SSL加密通信，没有带用户信息，老版本及社区版本都支持）<br>3：SASL_SSL（SSL加密通信，在数据开始时，会通过SASL方式登录鉴权，仅社区版本支持）</p>
   */
  AccessType?: number
  /**
   * <p>路由Id</p>
   */
  RouteId?: number
  /**
   * <p>路由网络类型(3:vpc路由;7:内部支撑路由;1:公网路由)</p>
   */
  VipType?: number
  /**
   * <p>虚拟IP列表</p>
   */
  VipList?: Array<VipEntity>
  /**
   * <p>域名</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Domain?: string
  /**
   * <p>域名port</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  DomainPort?: number
  /**
   * <p>时间戳</p>
   */
  DeleteTimestamp?: string
  /**
   * <p>子网Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Subnet?: string
  /**
   * <p>虚拟IP列表(1对1 broker节点)</p>
   */
  BrokerVipList?: Array<VipEntity>
  /**
   * <p>私有网络Id</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  VpcId?: string
  /**
   * <p>备注信息</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Note?: string
  /**
   * <p>路由的状态。1: 创建中，2: 创建成功，3: 创建失败，4: 删除中，6: 删除失败</p>
注意：此字段可能返回 null，表示取不到有效值。
   */
  Status?: number
}

/**
 * 表示ACL 规则的四元组信息
 */
export interface AclRuleInfo {
  /**
   * Acl操作方式，枚举值(所有操作: All, 读：Read，写：Write)
   */
  Operation: string
  /**
   * 权限类型，Deny：拒绝，Allow：允许。
   */
  PermissionType: string
  /**
   * 表示任何host都可以访问
   */
  Host: string
  /**
   * 用户，User:*表示任何user都可以访问，当前用户只能是用户列表中包含的用户。传入格式需要带【User:】前缀。例如用户A，传入为User:A。
   */
  Principal: string
}

/**
 * RenewCkafkaInstance请求参数结构体
 */
export interface RenewCkafkaInstanceRequest {
  /**
   * <p>ckafka集群实例Id,可通过<a href="https://cloud.tencent.com/document/product/597/40835">DescribeInstances</a>接口获取</p>
   */
  InstanceId: string
  /**
   * <p>续费时长, 默认为1, 单位是月</p>
   */
  TimeSpan?: number
}

/**
 * ACL对象实体
 */
export interface Acl {
  /**
   * Acl资源类型，（0:UNKNOWN，1:ANY，2:TOPIC，3:GROUP，4:CLUSTER，5:TRANSACTIONAL_ID）当前只有TOPIC，
   */
  ResourceType?: number
  /**
   * 资源名称，和resourceType相关如当resourceType为TOPIC时，则该字段表示topic名称，当resourceType为GROUP时，该字段表示group名称
   */
  ResourceName?: string
  /**
   * 用户列表，默认为User:*，表示任何user都可以访问，当前用户只能是用户列表中包含的用户
   */
  Principal?: string
  /**
   * 默认\*,表示任何host都可以访问，当前ckafka不支持host为\*，但是后面开源kafka的产品化会直接支持
   */
  Host?: string
  /**
   * Acl操作方式(0:UNKNOWN，1:ANY，2:ALL，3:READ，4:WRITE，5:CREATE，6:DELETE，7:ALTER，8:DESCRIBE，9:CLUSTER_ACTION，10:DESCRIBE_CONFIGS，11:ALTER_CONFIGS，12:IDEMPOTEN_WRITE)
   */
  Operation?: number
  /**
   * 权限类型(0:UNKNOWN，1:ANY，2:DENY，3:ALLOW)
   */
  PermissionType?: number
}

/**
 * Topic消息保留时间配置返回信息
 */
export interface TopicRetentionTimeConfigRsp {
  /**
   * 期望值，即用户配置的Topic消息保留时间(单位分钟)
   */
  Expect?: number
  /**
   * 当前值，即当前生效值(可能存在动态调整，单位分钟)
   */
  Current?: number
  /**
   * 最近变更时间
   */
  ModTimeStamp?: number
}

/**
 * 数据处理——二次解析参数
 */
export interface SecondaryAnalyseParam {
  /**
   * 分隔符
   */
  Regex: string
}

/**
 * CreateDatahubTask返回参数结构体
 */
export interface CreateDatahubTaskResponse {
  /**
   * <p>返回结果</p>
   */
  Result?: CreateDatahubTaskRes
  /**
   * 唯一请求 ID，由服务端生成，每次请求都会返回（若请求因其他原因未能抵达服务端，则该次请求不会获得 RequestId）。定位问题时需要提供该次请求的 RequestId。
   */
  RequestId?: string
}

/**
 * ClickHouse连接源参数
 */
export interface ClickHouseConnectParam {
  /**
   * ClickHouse的连接port
   */
  Port: number
  /**
   * ClickHouse连接源的用户名
   */
  UserName: string
  /**
   * ClickHouse连接源的密码
   */
  Password: string
  /**
   * ClickHouse连接源的实例资源
   */
  Resource: string
  /**
   * ClickHouse连接源是否为自建集群
   */
  SelfBuilt: boolean
  /**
   * ClickHouse连接源的实例vip，当为腾讯云实例时，必填
   */
  ServiceVip?: string
  /**
   * ClickHouse连接源的vpcId，当为腾讯云实例时，必填
   */
  UniqVpcId?: string
  /**
   * 是否更新到关联的Datahub任务
注意：此字段可能返回 null，表示取不到有效值。
   */
  IsUpdate?: boolean
}

/**
 * DescribeTopicSyncReplica请求参数结构体
 */
export interface DescribeTopicSyncReplicaRequest {
  /**
   * <p>实例ID</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40835">DescribeInstances</a></p>
   */
  InstanceId: string
  /**
   * <p>主题名称</p><p>取值参考：<a href="https://cloud.tencent.com/document/api/597/40847">DescribeTopic</a></p>
   */
  TopicName: string
  /**
   * <p>偏移量，不填默认为0</p>
   */
  Offset?: number
  /**
   * <p>返回数量，默认值为20，必须大于0。</p>
   */
  Limit?: number
  /**
   * <p>仅筛选未同步副本</p>
   */
  OutOfSyncReplicaOnly?: boolean
}

/**
 * ModifyDatahubTask请求参数结构体
 */
export interface ModifyDatahubTaskRequest {
  /**
   * <p>任务id</p>
   */
  TaskId: string
  /**
   * <p>任务名称</p>
   */
  TaskName?: string
  /**
   * <p>任务描述信息</p>
   */
  Description?: string
  /**
   * <p>任务并发上限，数据同步限流生效值，内网约一个并发20MB/s</p>
   */
  TasksMax?: number
  /**
   * <p>数据同步限流值上限,根据TasksMax参数预估参考值，可不传，实际不生效，内网约为一个并发20MB/s</p><p>单位：MB/s</p>
   */
  SyncThrottleLimit?: number
  /**
   * <p>开启自动扩容</p><p>枚举值：</p><ul><li>true： 自动扩容</li><li>false： 手动扩容</li></ul>
   */
  AutoExpandFlag?: boolean
}

/**
 * CreatePrometheus请求参数结构体
 */
export interface CreatePrometheusRequest {
  /**
   * ckafka集群实例Id,可通过[DescribeInstances](https://cloud.tencent.com/document/product/597/40835)接口获取
   */
  InstanceId: string
  /**
   * 私有网络Id,可通过[DescribeVpcs](https://cloud.tencent.com/document/product/215/15778)接口获取

   */
  VpcId: string
  /**
   * 子网Id,可通过[DescribeSubnets](https://cloud.tencent.com/document/product/215/15784)接口获取
   */
  SubnetId: string
}

/**
 * AclRule列表接口返回结果
 */
export interface AclRuleResp {
  /**
   * 总数据条数
   */
  TotalCount?: number
  /**
   * AclRule列表
   */
  AclRuleList?: Array<AclRule>
}

/**
 * DescribeCkafkaVersion请求参数结构体
 */
export interface DescribeCkafkaVersionRequest {
  /**
   * ckafka集群实例Id
   */
  InstanceId: string
}
