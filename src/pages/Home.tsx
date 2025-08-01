import { Link } from 'react-router-dom';

function Home() {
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

        {/* Header */}
        <header style={{ paddingTop: '0.375rem', paddingBottom: '0.375rem' }} className="flex justify-between items-center h-14 pr-6 pl-6">
          <div className="flex items-center">
            <div className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-dragon text-2xl" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <h1 style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[20px] font-medium">Labubu潮玩</h1>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-search" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Banner */}
          <div className="overflow-x-hidden overflow-y-hidden relative w-full h-[180px] mt-4 mb-6 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
            <img 
              src="https://static-dev.paraflowcontent.com/public/resource/image/174aa162-5c06-47a7-b060-c68f4576bc82.jpeg" 
              alt="Labubu最新限量版潮玩系列，色彩鲜艳的可爱怪物玩偶站在彩色背景前" 
              className="w-full h-full object-cover"
            />
            <div style={{ left: 0 }} className="flex absolute bottom-4 justify-center w-full">
              <div className="flex gap-y-1 gap-x-1">
                <div style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }} className="w-2 h-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"></div>
                <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)', opacity: '70%' }} className="w-2 h-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"></div>
                <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)', opacity: '70%' }} className="w-2 h-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"></div>
              </div>
            </div>
          </div>

          {/* New Products Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[16px] font-medium">新品速递</h2>
              <a style={{ color: 'rgba(122, 120, 129, 1)' }} href="#" className="flex items-center text-[12px]">
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            <div className="overflow-x-auto flex gap-y-4 gap-x-4 pb-2">
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
                <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/e7c6142a-d9eb-4150-8706-3a0959a2977e.jpeg" 
                    alt="粉色限量版Labubu玩偶，大眼睛可爱造型" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium">粉色限量Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="text-[14px] font-medium">¥299</span>
                    <div style={{ backgroundColor: 'rgba(163, 136, 238, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)' }} className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]">抢购中</div>
                  </div>
                </div>
              </div>
              
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
                <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/590c9e65-5640-4f62-a1a0-88c2a54d2a05.jpeg" 
                    alt="蓝色限量版Labubu玩偶，水晶质感造型" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium">蓝水晶Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="text-[14px] font-medium">¥349</span>
                    <div style={{ backgroundColor: 'rgba(255, 143, 171, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)' }} className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]">预约</div>
                  </div>
                </div>
              </div>
              
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden min-w-[140px] rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
                <div className="overflow-x-hidden overflow-y-hidden w-[140px] h-[140px]">
                  <img 
                    src="https://static-dev.paraflowcontent.com/public/resource/image/f2ee33ec-e04c-43b6-9f59-d0ae8936c5e6.jpeg" 
                    alt="夏日限定绿色Labubu玩偶，热带风情造型" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 pr-3 pb-3 pl-3">
                  <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="overflow-x-hidden overflow-y-hidden text-ellipsis whitespace-nowrap mb-1 text-[14px] font-medium">夏日限定Labubu</h3>
                  <div className="flex justify-between items-center">
                    <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="text-[14px] font-medium">¥399</span>
                    <div style={{ backgroundColor: 'rgba(123, 204, 248, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)' }} className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]">即将售罄</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hot Series Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[16px] font-medium">热门系列</h2>
              <a style={{ color: 'rgba(122, 120, 129, 1)' }} href="#" className="flex items-center text-[12px]">
                <span>查看全部</span>
                <i className="fas fa-chevron-right text-xs ml-1"></i>
              </a>
            </div>
            
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden mb-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className="overflow-x-hidden overflow-y-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/4664fd00-424b-4ff8-80a8-90920af38429.jpeg" 
                  alt="太空探险系列Labubu，多个小怪物穿着宇航服的场景" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="mb-1 text-[16px] font-medium">太空探险系列</h3>
                <p style={{ color: 'rgba(122, 120, 129, 1)' }} className="mb-3 text-[12px]">限量发售1000个，跨界宇宙探索主题</p>
                <div className="flex justify-between items-center">
                  <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="text-[14px] font-medium">¥599起</span>
                  <button style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }} className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[12px]">立即查看</button>
                </div>
              </div>
            </div>
            
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="overflow-x-hidden overflow-y-hidden rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className="overflow-x-hidden overflow-y-hidden w-full h-[200px]">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/7b8de5f9-fdb2-4974-8332-4e30ba7c228d.jpeg" 
                  alt="万圣节限定Labubu系列，橙色和黑色主题的怪物玩偶群" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 pr-4 pb-4 pl-4">
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="mb-1 text-[16px] font-medium">万圣节限定系列</h3>
                <p style={{ color: 'rgba(122, 120, 129, 1)' }} className="mb-3 text-[12px]">专为节日设计，糖果色幽灵主题</p>
                <div className="flex justify-between items-center">
                  <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="text-[14px] font-medium">¥499起</span>
                  <button style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }} className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[12px]">立即查看</button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6">
          <Link style={{ flexBasis: '0%' }} to="/" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-house" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
            </div>
            <span style={{ color: 'rgba(163, 136, 238, 1)' }} className="mt-1 text-[12px] font-medium">首页</span>
          </Link>
          <Link style={{ flexBasis: '0%' }} to="/draw" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-gift" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span style={{ color: 'rgba(122, 120, 129, 1)' }} className="mt-1 text-[12px]">抽盒</span>
          </Link>
          <Link style={{ flexBasis: '0%' }} to="/profile" className="flex flex-col grow shrink items-center">
            <div className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-user" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <span style={{ color: 'rgba(122, 120, 129, 1)' }} className="mt-1 text-[12px]">我的</span>
          </Link>
        </nav>
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex justify-center items-center h-[34px]">
          <div className="home-indicator w-[134px] h-[5px] rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"></div>
        </div>
      </div>
    </div>
  );
}

export default Home;