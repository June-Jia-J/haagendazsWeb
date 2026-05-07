/**
 * 哈根达斯产品图片配置
 * 图片文件放在 public/images/ 下，通过 /images/xxx 访问
 * 将对应名称的图片放入后即可在页面展示
 */
export interface ProductImageItem {
  /** 本地路径（相对 public，以 / 开头） */
  path: string
  /** 占位名称（用于文档与 alt） */
  name: string
  /** 用途说明 */
  usage: string
}

/** 首页主视觉横幅 */
export const HERO_IMAGE: ProductImageItem = {
  path: '/images/hero.jpg',
  name: '首页主视觉',
  usage: '首页顶部横幅大图',
}

/** 首页精选产品图（用于产品展示区） */
export const PRODUCT_GALLERY_IMAGES: ProductImageItem[] = [
  {
    path: '/images/product-1.jpg',
    name: '产品图-香草/经典',
    usage: '首页产品展示区第 1 张',
  },
  {
    path: '/images/product-2.jpg',
    name: '产品图-草莓/果味',
    usage: '首页产品展示区第 2 张',
  },
  {
    path: '/images/product-3.jpg',
    name: '产品图-巧克力/杯装',
    usage: '首页产品展示区第 3 张',
  },
]

/** 生日派对预订页配图 */
export const PARTY_PAGE_IMAGE: ProductImageItem = {
  path: '/images/party.jpg',
  name: '生日派对场景',
  usage: '生日派对预订页顶部或侧边装饰',
}

/** 专卖店查询页配图 */
export const STORE_PAGE_IMAGE: ProductImageItem = {
  path: '/images/store.jpg',
  name: '门店/冰淇淋',
  usage: '专卖店查询页顶部或侧边装饰',
}
