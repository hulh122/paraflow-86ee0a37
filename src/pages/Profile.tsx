import { Link } from 'react-router-dom';

function Profile() {
  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] labubu-app flex relative flex-col justify-between w-[390px] min-h-[844px]" style={{ lineHeight: 1.4 }}>
      {/* Status Bar */}
      <div>
        <div style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium">
          <div className="time">9:41</div>
          <div style={{ rowGap: '0.375rem', columnGap: '0.375rem' }} className="text-xs flex">
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header - User Info */}
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="pt-4 pr-6 pb-4 pl-6 rounded-br-3xl rounded-bl-3xl">
          <div className="flex items-center gap-y-4 gap-x-4">
            <div className="overflow-x-hidden overflow-y-hidden w-16 h-16 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full">
              <img 
                src="https://static-dev.paraflowcontent.com/public/resource/image/ca986930-0cfc-47d5-a855-d97a2409ba4f.jpeg" 
                alt="微笑的年轻亚洲女孩，戴着紫色发箍，卡通风格" 
                className="w-full h-full object-cover"
              />
            </div>
            <div style={{ flexBasis: '0%' }} className="grow shrink">
              <div className="flex items-center gap-y-2 gap-x-2">
                <h1 style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[20px] font-medium">小迷糊</h1>
                <div style={{ backgroundColor: 'rgba(241, 242, 246, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(122, 120, 129, 1)' }} className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[12px]">
                  UID: 890345
                </div>
              </div>
              <p style={{ color: 'rgba(122, 120, 129, 1)' }} className="mt-1 text-[12px]">收藏了 12 个 Labubu</p>
            </div>
          </div>
        </div>

        {/* Edit Profile Button */}
        <div className="px-6">
          <button style={{ backgroundColor: 'rgba(241, 242, 246, 1)', color: 'rgba(61, 57, 72, 1)' }} className="flex justify-center items-center gap-y-2 gap-x-2 w-full mt-4 pt-3 pb-3 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium">
            <i className="fas fa-pen-to-square" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            <span>编辑个人资料</span>
          </button>
        </div>

        {/* Labubu Collection */}
        <div className="mt-6 pr-6 pl-6">
          <div className="flex justify-between items-center mb-4">
            <h2 style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[16px] font-medium">我的 Labubu 收藏</h2>
            <a style={{ color: 'rgba(122, 120, 129, 1)' }} href="#" className="flex items-center text-[12px]">
              <span>全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          <div className="overflow-x-auto flex gap-y-4 gap-x-4 pb-2">
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/742d0a9d-1d4d-4f3f-abbb-4693f5b7a2b6.jpeg" 
                  alt="粉色限量版Labubu玩偶，大眼睛可爱造型" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 pr-3 pb-3 pl-3">
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium">粉色限量Labubu</h3>
                <div className="flex justify-between items-center">
                  <div style={{ color: 'rgba(122, 120, 129, 1)' }} className="text-[10px]">2023/03/12 获得</div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                  </button>
                </div>
              </div>
            </div>
            
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/93b0cfc2-0b40-43c4-9128-565360d2936e.jpeg" 
                  alt="蓝色水晶款Labubu玩偶，透明质感" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 pr-3 pb-3 pl-3">
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium">蓝水晶Labubu</h3>
                <div className="flex justify-between items-center">
                  <div style={{ color: 'rgba(122, 120, 129, 1)' }} className="text-[10px]">2023/05/20 获得</div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                  </button>
                </div>
              </div>
            </div>
            
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/cc7b983e-9def-4cdd-a152-0cd135935f28.jpeg" 
                  alt="万圣节限定版Labubu，南瓜主题橙色造型" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 pr-3 pb-3 pl-3">
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium">南瓜Labubu</h3>
                <div className="flex justify-between items-center">
                  <div style={{ color: 'rgba(122, 120, 129, 1)' }} className="text-[10px]">2023/10/31 获得</div>
                  <button className="flex justify-center items-center w-6 h-6">
                    <i className="fas fa-share-nodes" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Function List */}
        <div className="mt-6 pr-6 pl-6">
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
            <a style={{ borderBottomColor: 'rgba(241, 242, 246, 1)' }} href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b">
              <div className="flex items-center">
                <div style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }} className="flex justify-center items-center w-10 h-10 mr-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                  <i className="fas fa-box text-lg" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                </div>
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px]">订单管理</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>
            <a style={{ borderBottomColor: 'rgba(241, 242, 246, 1)' }} href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b">
              <div className="flex items-center">
                <div style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }} className="flex justify-center items-center w-10 h-10 mr-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                  <i className="fas fa-map-marker-alt text-lg" style={{ color: 'rgba(255, 143, 171, 1)' }}></i>
                </div>
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px]">收货地址</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>
            <a style={{ borderBottomColor: 'rgba(241, 242, 246, 1)' }} href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b">
              <div className="flex items-center">
                <div style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }} className="flex justify-center items-center w-10 h-10 mr-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                  <i className="fas fa-ticket text-lg" style={{ color: 'rgba(255, 217, 102, 1)' }}></i>
                </div>
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px]">我的优惠券</span>
              </div>
              <div className="flex items-center">
                <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="mr-2 text-[12px]">2张未使用</span>
                <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
              </div>
            </a>
            <a href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4">
              <div className="flex items-center">
                <div style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }} className="flex justify-center items-center w-10 h-10 mr-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                  <i className="fas fa-headset text-lg" style={{ color: 'rgba(123, 204, 248, 1)' }}></i>
                </div>
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px]">客服与帮助</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>
          </div>
        </div>

        {/* Community Card */}
        <div className="mt-6 pr-6 pl-6">
          <div style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }} className="overflow-x-hidden overflow-y-hidden relative pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
            <div style={{ zIndex: 10 }} className="relative">
              <h3 style={{ color: 'rgba(255, 255, 255, 1)' }} className="mb-1 text-[16px] font-medium">加入Labubu社区</h3>
              <p style={{ opacity: '80%', color: 'rgba(255, 255, 255, 1)' }} className="mb-3 text-[12px]">分享你的收藏，认识更多爱好者</p>
              <button style={{ backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)' }} className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[12px] font-medium">立即加入</button>
            </div>
            <div style={{ right: 0, bottom: 0 }} className="absolute">
              <img 
                style={{ opacity: '60%' }} 
                src="https://static-dev.paraflowcontent.com/public/resource/image/174c7472-5252-4a66-8264-d5268fe26258.jpeg" 
                alt="一群可爱的Labubu玩偶聚在一起，社区互动场景"
                className="w-20 h-20 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="mt-6 mb-6 pr-6 pl-6">
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
            <a style={{ borderBottomColor: 'rgba(241, 242, 246, 1)' }} href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b">
              <div className="flex items-center">
                <div style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }} className="flex justify-center items-center w-10 h-10 mr-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                  <i className="fas fa-sliders-h text-lg" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
                </div>
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px]">设置</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>
            <a style={{ borderBottomColor: 'rgba(241, 242, 246, 1)' }} href="#" className="flex justify-between items-center pt-4 pr-4 pb-4 pl-4 border-b">
              <div className="flex items-center">
                <div style={{ backgroundColor: 'rgba(247, 245, 252, 1)' }} className="flex justify-center items-center w-10 h-10 mr-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                  <i className="fas fa-shield-blank text-lg" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
                </div>
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px]">隐私政策</span>
              </div>
              <i className="fas fa-chevron-right" style={{ color: 'rgba(182, 181, 186, 1)' }}></i>
            </a>
            <a href="#" className="flex justify-center items-center pt-4 pr-4 pb-4 pl-4">
              <span style={{ color: 'rgba(231, 76, 60, 1)' }} className="text-[14px]">退出登录</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6">
          <Link style={{ flexBasis: '0%' }} to="/" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span style={{ color: 'rgba(122, 120, 129, 1)' }} className="mt-1 text-[12px]">首页</span>
          </Link>
          <Link style={{ flexBasis: '0%' }} to="/draw" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span style={{ color: 'rgba(122, 120, 129, 1)' }} className="mt-1 text-[12px]">抽盒</span>
          </Link>
          <Link style={{ flexBasis: '0%' }} to="/profile" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="mt-1 text-[12px] font-medium">我的</span>
          </Link>
        </nav>
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex justify-center items-center h-[34px]">
          <div className="home-indicator w-[134px] h-[5px] rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"></div>
        </div>
      </div>
    </div>
  );
}

export default Profile;