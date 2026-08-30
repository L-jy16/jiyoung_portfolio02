/** @format */

import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import RepleAreas from "../reple/RepleAreas";

const Blog = () => {
  const navigate = useNavigate();

  // 화면 전환 효과
  useEffect(() => {
    gsap.set(".work_img_wrap", { opacity: 0, x: "-100%" });
    gsap.set(
      ".work__title, .mobile_reple, .center_text, .comment, .reple_list, .desc, .work_back_button, .work_btn",
      { opacity: 0 }
    );

    setTimeout(() => {
      const tl = gsap.timeline();

      tl.to(".work_img_wrap", { opacity: 1, x: 0, duration: 0.41 });
      tl.to(".mobile_reple", { opacity: 1, duration: 0.41 });
      tl.to(".work__title", { opacity: 1, duration: 0.41 });
      tl.to(".center_text", { opacity: 1, duration: 0.41 });
      tl.to(".desc", { opacity: 1, duration: 0.41 });
      tl.to(".reple_list", { opacity: 1, duration: 0.41 });
      tl.to(".comment", { opacity: 1, duration: 0.41 });
      tl.to(".work_back_button", { opacity: 1, duration: 0.41 });
      tl.to(".work_btn", { opacity: 1, duration: 0.41 });
    });
  }, []);

  const mainHandle = () => {
    navigate("/home");
  };

  return (
    <div className="work_Detail">
      <div className="work__title" onClick={() => mainHandle()}>
        <h2>portfolio</h2>
        <span>lee ji young</span>
      </div>
      {/* work__title */}

      <div className="work_center right">
        <span className="center_text">
          blog <p>site</p>
        </span>
        <div className="work_img_wrap blog"></div>
        <div className="desc">
          <span>
            PHP를 활용하여 구현한 간단한 블로그 사이트입니다. 게시판과 회원가입,
            로그인 기능으로 구성되어 있습니다. MySQL 데이터베이스를 통해 사용자
            정보, 게시글, 댓글 등의 데이터를 효과적으로 저장 및 관리하고
            있습니다
          </span>
        </div>
      </div>
      {/* work_center */}

      <div className="work_footer">
        <div className="link_button">
          <Link to="/home" className="work_back_button">
            <span>Main site</span>
          </Link>
        </div>
        <div className="work_btn">
          <Link to="https://l-jy16.github.io/webs2024/php2/html/main.html">
            view
          </Link>
          <Link to="https://github.com/L-jy16/webs2024/tree/main/php2">
            code
          </Link>
        </div>
      </div>
      {/* work_footer */}

      {/* comment */}
      <RepleAreas position={"right"} />
    </div>
  );
};

export default Blog;
