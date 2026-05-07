/** 门店实体 */
export interface Store {
  id: string
  name: string
  city: string
  district: string
  address: string
  phone: string
  businessHours: string
}

/** 查询参数 */
export interface StoreQuery {
  city?: string
  district?: string
  keyword?: string
}

/** 静态种子数据 */
const storeList: Store[] = [
  {
    id: '1',
    name: '哈根达斯 北京国贸店',
    city: '北京市',
    district: '朝阳区',
    address: '建国门外大街1号国贸商城',
    phone: '010-12345678',
    businessHours: '10:00-22:00',
  },
  {
    id: '2',
    name: '哈根达斯 上海南京路店',
    city: '上海市',
    district: '黄浦区',
    address: '南京东路123号',
    phone: '021-87654321',
    businessHours: '09:30-22:30',
  },
  {
    id: '3',
    name: '哈根达斯 广州天河店',
    city: '广州市',
    district: '天河区',
    address: '天河路208号天河城',
    phone: '020-11112222',
    businessHours: '10:00-22:00',
  },
  {
    id: '4',
    name: '哈根达斯 北京西单店',
    city: '北京市',
    district: '西城区',
    address: '西单北大街131号',
    phone: '010-99998888',
    businessHours: '10:00-21:30',
  },
  {
    id: '5',
    name: '哈根达斯 上海徐家汇店',
    city: '上海市',
    district: '徐汇区',
    address: '漕溪北路88号',
    phone: '021-66665555',
    businessHours: '10:00-22:00',
  },
]

/** 获取门店列表（当前返回静态数据） */
export function getStoreList(): Store[] {
  return storeList
}
