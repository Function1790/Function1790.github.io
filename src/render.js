// ============================================================
// 커스텀 마크다운 렌더러
// 지원 문법: #/##/###, 리스트, <desc>키|값</desc>, img('..'),
// bgImg('..'), ``` 코드 펜스, `code`, **bold**, ---, <a>, <blue>, <red>
// ============================================================
async function render(mdPath) {
  const response = await fetch(mdPath);
  const text = await response.text();

  const lines = text.split("\n");
  let html = "";
  let inList = false;
  let inCode = false;
  let codeBuffer = [];
  let codeLang = "";
  let descRows = "";
  let title = "";

  const closeList = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };

  for (let raw of lines) {
    const line = raw.trim();

    // ---------- 코드 펜스 ----------
    if (line.startsWith("```")) {
      if (!inCode) {
        closeList();
        inCode = true;
        codeLang = line.slice(3).trim();
        codeBuffer = [];
      } else {
        const escaped = codeBuffer
          .join("\n")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        const langLabel = codeLang
          ? `<span class="code-lang">${codeLang}</span>`
          : "";
        html += `<div class="code-block">${langLabel}<pre><code>${escaped}</code></pre></div>`;
        inCode = false;
      }
      continue;
    }

    if (inCode) {
      codeBuffer.push(raw);
      continue;
    }

    // ---------- 제목 ----------
    if (line.startsWith("### ")) {
      closeList();
      html += `<h3>${parseInline(line.slice(4))}</h3>`;
    } else if (line.startsWith("## ")) {
      closeList();
      html += `<h2>${parseInline(line.slice(3))}</h2>`;
    } else if (line.startsWith("# ")) {
      closeList();
      title = line.slice(2).trim();
      html += `<h1>${parseInline(title)}</h1>`;
    }

    // ---------- 리스트 ----------
    else if (line.startsWith("- ")) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${parseInline(line.slice(2))}</li>`;
    }

    // ---------- 메타 정보(desc) — 상단 유리 패널로 모음 ----------
    else if (line.startsWith("<desc>") && line.endsWith("</desc>")) {
      const content = line
        .slice(6, -7)
        .split("|")
        .map((part) => part.trim());
      if (content.length === 2) {
        descRows += `
        <div class="desc-row">
          <div class="desc-key">${parseInline(content[0])}</div>
          <div class="desc-value">${parseInline(content[1])}</div>
        </div>`;
      }
    } else {
      closeList();

      // ---------- 이미지 ----------
      const imgMatch = line.match(/^img\(['"](.+?)['"]\)$/);
      const bgImgMatch = line.match(/^bgImg\(['"](.+?)['"]\)$/);
      if (imgMatch) {
        html += `<img src="${imgMatch[1]}" alt="" loading="lazy">`;
      } else if (bgImgMatch) {
        html += `<div class="main-img-wrap"><img src="${bgImgMatch[1]}" id="main-img" alt=""></div>`;
      } else if (line !== "") {
        html += `<p>${parseInline(line)}</p>`;
      } else {
        html += `<br>`;
      }
    }
  }

  closeList();

  // 읽기 시간 (한글 기준 분당 약 500자)
  const plain = text.replace(/[#\-*`<>]/g, "").replace(/\s/g, "");
  const minutes = Math.max(1, Math.round(plain.length / 500));

  // desc 패널을 h1 바로 뒤에 삽입
  if (descRows) {
    const meta = `
    <div class="post-meta glass-low">
      ${descRows}
      <div class="desc-row">
        <div class="desc-key">읽는 시간</div>
        <div class="desc-value">약 ${minutes}분</div>
      </div>
    </div>`;
    const h1End = html.indexOf("</h1>");
    if (h1End !== -1) {
      html = html.slice(0, h1End + 5) + meta + html.slice(h1End + 5);
    } else {
      html = meta + html;
    }
  }

  if (title) {
    document.title = `${title} — Function1790`;
  }

  document.getElementById("content").innerHTML = html;
}

// 인라인 문법 변환
function parseInline(text) {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>") // 인라인 코드
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>") // 볼드
    .replace(/---/g, "<hr>") // 구분선
    .replace(/<a>(.*?)<\/a>/g, (_, url) => {
      const displayText = url.replace(/^https:\/\/github\.com\//, "");
      return `<a href="${url}" target="_blank" rel="noopener">${displayText}</a>`;
    }) // 링크
    .replace(/<blue>(.*?)<\/blue>/g, '<span class="c-blue">$1</span>')
    .replace(/<red>(.*?)<\/red>/g, '<span class="c-red">$1</span>');
}
