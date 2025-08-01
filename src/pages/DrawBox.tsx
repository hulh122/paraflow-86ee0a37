import { useState } from 'react';
import { Link } from 'react-router-dom';

function DrawBox() {
  const [isDrawing, setIsDrawing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [drawnItem, setDrawnItem] = useState<string>('');

  const handleDraw = () => {
    setIsDrawing(true);
    
    setTimeout(() => {
      const items = ['太空船长', '星际探险家', '星球守护者', '银河旅行者'];
      const randomItem = items[Math.floor(Math.random() * items.length)];
      setDrawnItem(randomItem);
      setIsDrawing(false);
      setShowResult(true);
    }, 2000);
  };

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
            <Link to="/" className="flex justify-center items-center w-8 h-8 mr-2">
              <i className="fas fa-chevron-left text-lg" style={{ color: 'rgba(61, 57, 72, 1)' }}></i>
            </Link>
            <div>
              <h1 style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[16px] font-medium">星际探险限定系列</h1>
              <p style={{ color: 'rgba(122, 120, 129, 1)' }} className="text-[12px]">Labubu太空探险家</p>
            </div>
          </div>
          <div className="bg-transparent flex justify-center items-center w-8 h-8">
            <i className="fas fa-history" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-col pr-6 pl-6">
          {/* Probability Display */}
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
            <h2 style={{ color: 'rgba(61, 57, 72, 1)' }} className="mb-3 text-[16px] font-medium">抽盒概率</h2>
            
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px] font-medium">太空船长 (稀有)</span>
                <span style={{ color: 'rgba(255, 143, 171, 1)' }} className="text-[12px] font-medium">5%</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                <div className="h-2 rounded-full" style={{ backgroundColor: 'rgba(255, 143, 171, 1)', width: '5%' }}></div>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px] font-medium">星际探险家 (限定)</span>
                <span style={{ color: 'rgba(123, 204, 248, 1)' }} className="text-[12px] font-medium">15%</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                <div className="h-2 rounded-full" style={{ backgroundColor: 'rgba(123, 204, 248, 1)', width: '15%' }}></div>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px] font-medium">星球守护者 (普通)</span>
                <span style={{ color: 'rgba(130, 224, 170, 1)' }} className="text-[12px] font-medium">30%</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                <div className="h-2 rounded-full" style={{ backgroundColor: 'rgba(130, 224, 170, 1)', width: '30%' }}></div>
              </div>
            </div>

            <div className="mb-1">
              <div className="flex justify-between items-center mb-1">
                <span style={{ color: 'rgba(61, 57, 72, 1)' }} className="text-[14px] font-medium">银河旅行者 (普通)</span>
                <span style={{ color: 'rgba(255, 217, 102, 1)' }} className="text-[12px] font-medium">50%</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'rgba(241, 242, 246, 1)' }}>
                <div className="h-2 rounded-full" style={{ backgroundColor: 'rgba(255, 217, 102, 1)', width: '50%' }}></div>
              </div>
            </div>
          </div>

          {/* Draw Box Animation Area */}
          {!showResult && (
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className={`flex justify-center items-center w-[240px] h-[240px] mb-4 ${isDrawing ? 'animate-bounce' : ''}`}>
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/5f07d079-b3e0-45ba-835a-97e26bad6639.jpeg" 
                  alt="彩色神秘盒子，星际主题的Labubu潮玩盒子，带有星星和宇宙元素装饰" 
                  className="w-[240px] h-[240px] object-cover"
                />
              </div>
              <div className="text-center">
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="mb-2 text-[16px] font-medium">
                  {isDrawing ? '抽盒中...' : '准备好开启你的太空探险了吗？'}
                </h3>
                <p style={{ color: 'rgba(122, 120, 129, 1)' }} className="text-[12px]">
                  {isDrawing ? '正在为你揭晓神秘的Labubu' : '点击下方按钮，揭晓你的专属Labubu'}
                </p>
              </div>
            </div>
          )}

          {/* Result Display */}
          {showResult && (
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex flex-col items-center mb-5 pt-4 pr-4 pb-4 pl-4 rounded-tl-3xl rounded-tr-3xl rounded-br-3xl rounded-bl-3xl">
              <div className="flex justify-center items-center w-[240px] h-[240px] mb-4">
                <img 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/64286bce-7aac-4f81-b035-23ae64876b94.jpeg" 
                  alt="限定版太空Labubu玩偶，穿着银色宇航服，大眼睛，蓝色皮肤，可爱表情" 
                  className="w-[240px] h-[240px] object-cover"
                />
              </div>
              <div className="text-center mb-4">
                <div className="flex justify-center mb-1">
                  <span style={{ backgroundColor: 'rgba(123, 204, 248, 1)', paddingTop: '0.125rem', paddingBottom: '0.125rem', color: 'rgba(255, 255, 255, 1)' }} className="pr-2 pl-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full text-[10px]">限定款</span>
                </div>
                <h3 style={{ color: 'rgba(61, 57, 72, 1)' }} className="mb-1 text-[20px] font-medium">恭喜！欧气爆发！</h3>
                <h4 style={{ color: 'rgba(163, 136, 238, 1)' }} className="mb-2 text-[16px] font-medium">你获得了「{drawnItem}」</h4>
                <p style={{ color: 'rgba(122, 120, 129, 1)' }} className="text-[12px]">全球限量发售，仅1000个</p>
              </div>
              <div className="flex gap-y-3 gap-x-3">
                <button 
                  style={{ backgroundColor: 'rgba(255, 255, 255, 1)', color: 'rgba(163, 136, 238, 1)', borderColor: 'rgba(163, 136, 238, 1)' }} 
                  className="pt-2 pr-4 pb-2 pl-4 border rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium"
                  onClick={() => {
                    setShowResult(false);
                    setDrawnItem('');
                  }}
                >
                  加入收藏
                </button>
                <button style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }} className="pt-2 pr-4 pb-2 pl-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[14px] font-medium">立即寄出</button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <div className="pr-6 pb-6 pl-6">
          <button 
            className={`overflow-x-hidden overflow-y-hidden flex relative justify-center items-center w-full pt-4 pb-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-2xl text-[16px] font-medium ${isDrawing ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{ backgroundColor: 'rgba(163, 136, 238, 1)', color: 'rgba(255, 255, 255, 1)' }}
            onClick={handleDraw}
            disabled={isDrawing || showResult}
          >
            <span style={{ zIndex: 10 }}>
              {showResult ? '再抽一次 ¥69' : (isDrawing ? '抽取中...' : '立即抽取 ¥69')}
            </span>
          </button>
        </div>
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} className="flex justify-center items-center h-[34px]">
          <div className="home-indicator w-[134px] h-[5px] rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"></div>
        </div>
      </div>
    </div>
  );
}

export default DrawBox;