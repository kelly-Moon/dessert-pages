import React from "react";
import Info from "../components/sections/Info";
import Image from "../components/common/Image";
import Card from "../components/common/Card";
import { imageData2 } from "../data/imageData";
import { cardData } from "../data/cardData";

const About = () => {
  return (
    <>
      <Info />
      <Image
        blindTitle={"디저트의 세계를 만나보세요"}
        title={"프리미어 케이크와 디저트를 만나보세요"}
        desc={"유러피언 디저트의 본질을 추구한 고급 원재료와 차별화된 레시피"}
        data={imageData2}
      />
      <Card
        title={"다양한 디져트의 세계로 오세요"}
        desc={
          "투썸플레이스는 프리미엄 커피 & 디저트 카페의 리딩 브랜드로서 디저트 카페 문화의 차별화된 제품과 서비스를 선보일 것입니다."
        }
        data={cardData}
      />
    </>
  );
};

export default About;
