/* ULIS LinkUp: shared script. Each block runs only on the page that has its elements. */
(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TODAY=new Date(); TODAY.setHours(0,0,0,0);
const fmt=d=>d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const BASE='https://student.ulis.vnu.edu.vn/';
const TEAM_MAIL='thutrangtran2207@gmail.com';
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const bullet='<svg class="bullet" viewBox="0 0 100 100" aria-hidden="true"><use href="#pc"/></svg>';
// Forms have no server: after validation they open the visitor's mail app with the request written out for Nhóm 125.
const mailTeam=(subject,body)=>{location.href=`mailto:${TEAM_MAIL}?subject=${encodeURIComponent('[ULIS LinkUp] '+subject)}&body=${encodeURIComponent(body)}`;};
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
function checkField(state,el,cond,msg){const fd=el.closest('.field');fd.classList.toggle('bad',!cond);$('.hint',fd).textContent=cond?'':msg;if(!cond&&state.ok){state.ok=false;el.focus();}}

/* ---------------- dialog ---------------- */
const dlg=$('#dlg');
function openDlg(html){dlg.innerHTML=html;dlg.showModal();$('.x',dlg).onclick=()=>dlg.close();}
dlg&&dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
const head=(title,sub)=>`<div class="dlg-head"><h2 id="dlgTitle">${esc(title)}</h2>${sub?`<p class="org">${esc(sub)}</p>`:''}<button class="x" aria-label="Đóng">×</button></div>`;

/* ---------------- data: scholarships (from student.ulis.vnu.edu.vn, Học bổng) ---------------- */
const SCH=[
 {id:'yamada',name:'Học bổng Yamada 2026-2027',org:'Quỹ Yamada, Nhật Bản',type:'Doanh nghiệp, tổ chức',country:'Nhật Bản',value:'200 USD',slots:'06 suất',
  who:'Sinh viên học lực khá trở lên, rèn luyện tốt trở lên năm 2025-2026.',years:[1,2,3,4],level:1,hard:false,posted:'2026-12-08',deadline:'2026-12-11',time:'17h00',cycle:12,
  cond:['Kết quả học tập loại khá trở lên, rèn luyện loại tốt trở lên năm học 2025-2026.','Ưu tiên cán bộ lớp, Đoàn - Hội, tham gia nghiên cứu khoa học, hoạt động cộng đồng, có hoàn cảnh khó khăn.'],
  docs:['Bảng điểm năm học 2025-2026 có xác nhận của đơn vị đào tạo','Bản tự giới thiệu theo mẫu (Phụ lục 1)','Bài viết tìm hiểu về Quỹ Yamada (1-2 trang A4, khuyến khích dịch sang tiếng Anh hoặc tiếng Nhật)','Bài phát biểu cảm tưởng khi được xét học bổng (1-2 trang A4)','Bản sao chứng nhận thành tích, hoạt động (nếu có)','Gộp thành 01 file PDF, đặt tên theo họ tên'],
  how:'Nộp bản mềm qua biểu mẫu trực tuyến trong thông báo.',slug:'thong-bao-chuong-trinh-hoc-bong-yamada-nhat-ban-nam-hoc-2026-2027/'},
 {id:'mitsubishi',name:'Học bổng Mitsubishi 2026-2027',org:'Quỹ Mitsubishi, Nhật Bản',type:'Doanh nghiệp, tổ chức',country:'Nhật Bản',value:'1.200 USD/năm',slots:'01 suất',
  who:'Sinh viên chính quy năm 3, năm 4, học lực giỏi trở lên.',years:[3,4],level:2,hard:false,posted:'2026-11-05',deadline:'2026-11-11',time:'17h00',cycle:11,
  cond:['Sinh viên đại học chính quy, toàn thời gian, năm thứ 3 hoặc thứ 4.','Học tập loại giỏi trở lên, rèn luyện loại tốt trở lên năm 2025-2026.','Ưu tiên bạn muốn làm việc tại Nhật Bản hoặc doanh nghiệp Nhật, đang học tiếng Nhật, nghiên cứu Nhật Bản hoặc định học sau đại học tại Nhật.'],
  docs:['Bản thông tin sinh viên bằng tiếng Anh, có ảnh màu (theo mẫu của Quỹ)','Bản tự giới thiệu bằng tiếng Việt, có ảnh (theo mẫu)','Bảng điểm 2025-2026 bằng tiếng Anh có xác nhận','Bản photo chứng nhận thành tích, hoạt động (nếu có)','Xếp theo thứ tự, đựng trong túi hồ sơ ghi đủ thông tin'],
  how:'Nộp bản cứng tại Phòng Đào tạo và Người học, phòng 106 nhà A1.',slug:'thong-bao-hoc-bong-mitsubishi-nhat-ban-nam-hoc-2026-2027/'},
 {id:'nghiluc',name:'Học bổng Nghị lực ĐHQGHN 2026-2027',org:'Đại học Quốc gia Hà Nội',type:'Khuyến khích và tài trợ của trường',country:'Việt Nam',value:'10.000.000 đ',slots:'02 suất',
  who:'Sinh viên gặp thiên tai, tai nạn, bệnh hiểm nghèo, mất nguồn nuôi dưỡng hoặc hoàn cảnh đặc biệt.',years:[1,2,3,4],level:0,hard:true,posted:'2026-10-15',deadline:'2026-10-19',time:'12h00',cycle:10,
  cond:['Sinh viên ĐHQGHN gặp thiên tai, tai nạn, bệnh hiểm nghèo, mất nguồn nuôi dưỡng chính hoặc hoàn cảnh đặc biệt khác cần hỗ trợ để tiếp tục học.','Chưa nhận học bổng ngoài ngân sách khác trong năm học 2026-2027.'],
  docs:['Bản tự giới thiệu hoặc đơn đề nghị theo mẫu, nêu rõ hoàn cảnh và nhu cầu hỗ trợ','Minh chứng về hoàn cảnh (nếu có)','Minh chứng thành tích học tập, hoạt động xã hội (nếu có)','Scan thành 01 file PDF, tên file là họ tên'],
  how:'Nộp bản mềm qua đường link trong thông báo.',slug:'thong-bao-chuong-trinh-hoc-bong-nghi-luc-dhqghn-nam-hoc-2026-2027/'},
 {id:'posco',name:'Học bổng Posco 2026-2027',org:'Quỹ Posco, Hàn Quốc',type:'Doanh nghiệp, tổ chức',country:'Hàn Quốc',value:'1.000 USD/năm',slots:'01 chính thức, 01 dự bị',
  who:'Sinh viên năm 2, 3, 4 có kết quả học tập từ 3.0, rèn luyện tốt trở lên.',years:[2,3,4],level:2,hard:false,posted:'2026-10-05',deadline:'2026-10-09',time:'15h00',cycle:10,
  cond:['Sinh viên năm thứ 2, 3, 4, kết quả học tập từ 3.0 trở lên, rèn luyện tốt trở lên năm 2025-2026.','Ưu tiên tham gia nghiên cứu khoa học, Đoàn - Hội, hoạt động xã hội, có hoàn cảnh khó khăn.','Chưa nhận học bổng ngoài ngân sách nào trong năm học 2026-2027.'],
  docs:['Bảng điểm 2025-2026 có xác nhận','Bản tự giới thiệu có ảnh, bằng tiếng Việt','Application Form bằng tiếng Anh','Căn cước công dân','Thẻ sinh viên','Tài liệu chứng minh thành tích (nếu có)'],
  how:'Nộp bản cứng tại phòng 106 nhà A1, chuẩn bị bản mềm khi có yêu cầu.',slug:'thong-bao-chuong-trinh-hoc-bong-posco-han-quoc-nam-hoc-2026-2027/'},
 {id:'ponychung',name:'Học bổng Pony Chung 2026-2027',org:'Quỹ Pony Chung, Hàn Quốc',type:'Doanh nghiệp, tổ chức',country:'Hàn Quốc',value:'600 USD/năm',slots:'06 suất',
  who:'Sinh viên học lực giỏi, rèn luyện tốt; 02 suất dành cho Khoa NN&VH Hàn Quốc.',years:[1,2,3,4],level:2,hard:false,posted:'2026-09-22',deadline:'2026-09-29',time:'11h30',cycle:9,
  cond:['Học tập loại giỏi trở lên, rèn luyện loại tốt trở lên năm 2025-2026.','Ưu tiên nghiên cứu khoa học, Đoàn - Hội, hoàn cảnh khó khăn, có nguyện vọng trao đổi hoặc học thạc sĩ tại Đại học Korea.','02 suất cho sinh viên năm 2, 3 Khoa NN&VH Hàn Quốc muốn tham gia trao đổi tại Đại học Korea.'],
  docs:['Bảng điểm 2025-2026 có xác nhận','Bản giới thiệu có ảnh theo mẫu','Bài viết tìm hiểu về chương trình Pony Chung','Bài phát biểu cảm tưởng, nêu nguyện vọng trao đổi hoặc học thạc sĩ','Minh chứng chứng chỉ ngoại ngữ, hoạt động, hoàn cảnh (nếu có)'],
  how:'Nộp bản cứng tại phòng 106 nhà A1.',slug:'thong-bao-chuong-trinh-hoc-bong-pony-chung-han-quoc-nam-hoc-2026-2027/'},
 {id:'kkht',name:'Học bổng khuyến khích học tập',org:'Trường Đại học Ngoại ngữ - ĐHQGHN',type:'Khuyến khích và tài trợ của trường',country:'Việt Nam',value:'Theo quy định',slots:'Xét theo học kỳ',
  who:'Sinh viên học tập, rèn luyện từ khá trở lên, hoàn thành ít nhất 15 tín chỉ trong kỳ.',years:[1,2,3,4],level:1,hard:false,posted:'2026-03-26',deadline:null,cycle:null,note:'Xét tự động theo từng học kỳ. Trường hợp không đủ tín chỉ cần khai báo theo biểu mẫu (HKII: đến hết 05/10/2026).',
  cond:['Học tập, rèn luyện đạt loại khá trở lên, không bị kỷ luật từ mức khiển trách.','Hoàn thành ít nhất 15 tín chỉ trong kỳ xét (không tính học lại, cải thiện, GDTC, GDQP, kỹ năng bổ trợ).','Học kỳ cuối: xét theo kết quả tốt nghiệp và điểm rèn luyện toàn khóa.'],
  docs:['Không cần nộp hồ sơ nếu đủ điều kiện','Nếu không đủ 15 tín chỉ theo kế hoạch: khai báo vào biểu mẫu trong văn bản'],
  how:'Nhà trường xét theo kết quả học kỳ, công bố quyết định cấp học bổng.',slug:'thong-bao-ve-viec-xet-hoc-bong-khuyen-khich-hoc-tap-nam-hoc-2025-2026/'},
 {id:'kt',name:'Học bổng K-T 2025-2026',org:'Quỹ học bổng K-T',type:'Doanh nghiệp, tổ chức',country:'Việt Nam',value:'5.000.000 đ/năm',slots:'03 suất',
  who:'Sinh viên học lực khá, có hoàn cảnh khó khăn; năm nhất cần từ 22 điểm xét tuyển.',years:[1,2,3,4],level:1,hard:true,posted:'2026-03-25',deadline:'2026-04-07',time:'11h30',cycle:3,
  cond:['Học tập loại khá trở lên, rèn luyện tốt trở lên.','Năm thứ nhất: điểm xét tuyển đại học từ 22 điểm trở lên (chưa nhân hệ số).','Có hoàn cảnh khó khăn, có tinh thần vượt khó.'],
  docs:['Bản tự giới thiệu theo mẫu','Bảng điểm năm học trước có xác nhận; năm nhất nộp giấy triệu tập và giấy chứng nhận kết quả thi THPT','Minh chứng hoàn cảnh khó khăn','Bài viết tìm hiểu về Quỹ K-T (1-2 trang A4)','Bài phát biểu cảm tưởng (1-2 trang A4)','Chứng nhận thành tích trong 01 năm gần đây (nếu có)'],
  how:'Nộp tại phòng 106 nhà A1, túi hồ sơ 25 x 34 cm.',slug:'thong-bao-chuong-trinh-hoc-bong-k-t-nam-hoc-2025-2026/'},
 {id:'nitori',name:'Học bổng Nitori 2025',org:'Quỹ Nitori, Nhật Bản',type:'Doanh nghiệp, tổ chức',country:'Nhật Bản',value:'13.000.000 đ',slots:'10 suất',
  who:'Sinh viên năm 2, 3 ngành Ngôn ngữ Trung Quốc, Nhật Bản, Anh; điểm kỳ trước trên 3.2.',years:[2,3],level:3,hard:false,posted:'2025-12-11',deadline:'2025-12-17',time:'17h00',cycle:12,
  cond:['Sinh viên năm 2 hoặc năm 3 ngành Ngôn ngữ Trung Quốc, Ngôn ngữ Nhật Bản, Ngôn ngữ Anh.','Điểm học tập kỳ 2 năm 2024-2025 trên 3.2, tích cực hoạt động hữu nghị quốc tế và xã hội.','Không xét sinh viên dự định du học từ 1 tháng trở lên, sinh viên có lương như nhân viên chính thức, hoặc đã nhận học bổng ngoài ngân sách khác.'],
  docs:['Đơn xin cấp học bổng theo mẫu','Báo cáo dự định sử dụng học bổng và ý nghĩa của học bổng với bản thân','Bảng điểm học kỳ có dấu đỏ (xin qua hệ thống một cửa)'],
  how:'Nộp bản cứng tại phòng 106 nhà A1.',slug:'thong-bao-chuong-trinh-hoc-bong-nitori-nam-2025/'},
 {id:'macau',name:'Trao đổi kỳ Xuân tại Đại học Macau',org:'University of Macau, Trung Quốc',type:'Trao đổi quốc tế',country:'Trung Quốc (Macau)',value:'Miễn học phí tại UM',slots:'Tối đa 04 suất',
  who:'Sinh viên được đơn vị đào tạo đề cử (tối đa 02 ứng viên mỗi đơn vị), hạnh kiểm tốt.',years:[2,3,4],level:1,hard:false,posted:'2025-09-19',deadline:null,cycle:9,note:'Học tại UM từ 01/2026 đến 05/2026. Hạn nộp ghi trong thông báo gốc.',
  cond:['Được đơn vị đào tạo đề cử, tối đa 02 ứng viên mỗi đơn vị.','Hạnh kiểm tốt, cam kết tham gia đầy đủ chương trình.','Đóng học phí tại ULIS như bình thường trong kỳ trao đổi.'],
  docs:['Hồ sơ theo hướng dẫn trong thông báo gốc'],
  how:'Miễn phí đăng ký và học phí tại UM; có thể ứng tuyển học bổng IES 15.000 MOP (khoảng 1.800 USD), số lượng giới hạn, xét cạnh tranh.',slug:'thong-bao-chuong-trinh-trao-doi-tai-dai-hoc-macau-trung-quoc-ky-xuan-nam-hoc-2025-2026/'},
 {id:'ulis70',name:'Học bổng ULIS 70 năm',org:'Trường Đại học Ngoại ngữ - ĐHQGHN',type:'Khuyến khích và tài trợ của trường',country:'Việt Nam',value:'5.000.000 đ',slots:'70 suất',
  who:'Sinh viên hệ chính quy đang học tại Trường năm học 2025-2026.',years:[1,2,3,4],level:0,hard:true,posted:'2025-10-31',deadline:null,cycle:null,note:'Học bổng trao một lần nhân dịp kỷ niệm 70 năm thành lập Trường (đã trao cho 70 sinh viên).',
  cond:['Sinh viên hệ chính quy đang theo học năm 2025-2026.','Đã trao cho 70 sinh viên có hoàn cảnh đặc biệt, vươn lên trong học tập.'],
  docs:['Theo thông tin chi tiết trong thông báo gốc'],how:'Chương trình đặc biệt, không lặp lại hằng năm.',slug:'thong-bao-chuong-trinh-hoc-bong-nhan-dip-70-nam-thanh-lap-truong/'},
 {id:'taiwan',name:'Học bổng thạc sĩ tại Đài Loan',org:'Văn phòng Học bổng Giáo dục Quốc tế',type:'Du học',country:'Đài Loan',value:'Học bổng thạc sĩ',slots:'Đang kết nối',
  who:'Hướng tới sinh viên Khoa NN&VH Trung Quốc và Khoa NN&VH Anh.',years:[3,4],level:1,hard:false,posted:'2025-10-17',deadline:null,cycle:null,note:'Buổi làm việc 15/10/2025 tại ULIS Career Hub mở hướng kết nối; chưa có đợt tuyển chính thức.',
  cond:['Thông tin tuyển chọn sẽ được công bố trong các thông báo tiếp theo.'],docs:['Chưa công bố'],how:'Theo dõi chuyên mục Học bổng để nhận thông báo đợt tuyển.',slug:'%f0%9f%8e%93-ket-noi-co-hoi-hoc-bong-thac-si-tai-dai-loan-cho-sinh-vien-ulis-%f0%9f%8c%8f/'}
];
const TYPES=['Trao đổi quốc tế','Du học','Doanh nghiệp, tổ chức','Khuyến khích và tài trợ của trường'];
const COUNTRIES=['Nhật Bản','Hàn Quốc','Việt Nam','Trung Quốc (Macau)','Đài Loan'];
const STATUSES=['Đang mở','Sắp hết hạn','Đã đóng','Xét theo học kỳ'];
function status(s){
  if(!s.deadline) return s.id==='kkht'?{k:'Xét theo học kỳ',c:''}:{k:'Đã đóng',c:'closed',info:true};
  const d=new Date(s.deadline+'T00:00:00'); const diff=(d-TODAY)/864e5;
  if(diff<0) return {k:'Đã đóng',c:'closed'};
  if(diff<=14) return {k:'Sắp hết hạn',c:'soon'};
  return {k:'Đang mở',c:'open'};
}
function nextCycle(s){
  if(!s.cycle) return null;
  let y=TODAY.getFullYear(); let m=s.cycle-1;
  const cand=new Date(y,m,1); if(cand<new Date(TODAY.getFullYear(),TODAY.getMonth(),1) || (s.deadline && new Date(s.deadline)>=new Date(y,m,1) && new Date(s.deadline).getFullYear()===y)) cand.setFullYear(y+1);
  return cand;
}

/* ---------------- scholarship hub ---------------- */
const saved=new Set(store.get('lu-saved',[]));
const persist=()=>store.set('lu-saved',[...saved]);
function syncSaveButtons(id){$$(`[data-save="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',saved.has(id));b.textContent=saved.has(id)?'Đã lưu':'Lưu';});
  const c=$('#savedCount');if(c)c.textContent=saved.size;}
// "Lưu" opens the reminder form: the scholarship is kept on this device and the email goes to Nhóm 125 for deadline reminders.
function saveFlow(id,after){
  const s=SCH.find(x=>x.id===id);
  if(saved.has(id)){saved.delete(id);persist();syncSaveButtons(id);after&&after();return;}
  const nc=nextCycle(s);
  openDlg(`${head('Lưu và nhận nhắc hạn',s.name)}<div class="dlg-body">
    <p>Học bổng sẽ nằm trong mục <b>Đã lưu</b> của bạn trên trình duyệt này. Để lại email, Nhóm 125 sẽ báo khi ${esc(s.name.replace(/ \d{4}.*$/,''))} mở đợt mới${nc?` (dự kiến tháng ${nc.getMonth()+1}/${nc.getFullYear()})`:''} và nhắc trước hạn nộp 7 ngày.</p>
    <form class="mform" id="saveForm" novalidate style="margin-top:20px">
      <div class="field"><label class="vis" for="sEmail">Email nhận thông báo *</label><input id="sEmail" type="email" required placeholder="ten@gmail.com" value="${esc(store.get('lu-email',''))}"><span class="hint"></span></div>
      <div class="field"><span class="vis" style="font-size:14px;font-weight:600">Bạn muốn nhận</span><div class="radio-row"><label><input type="checkbox" name="opt" value="Đợt mới" checked>Khi mở đợt mới</label><label><input type="checkbox" name="opt" value="Nhắc trước hạn 7 ngày" checked>Nhắc trước hạn 7 ngày</label></div></div>
      <div class="dlg-actions" style="margin-top:8px"><button class="btn" type="submit">Lưu và đăng ký nhắc hạn</button><button class="link" type="button" id="saveOnly" style="background:none;border:0;cursor:pointer;font-size:16px">Chỉ lưu, không cần email</button></div>
      <p class="form-msg" id="sOut" aria-live="polite"></p>
    </form></div>`);
  const done=(msg)=>{saved.add(id);persist();syncSaveButtons(id);$('#sOut').className='form-msg ok';$('#sOut').style.color='#1F5130';$('#sOut').textContent=msg;after&&after();};
  $('#saveOnly').onclick=()=>{done('Đã lưu. Bật bộ lọc "Chỉ học bổng đã lưu" để xem lại bất cứ lúc nào.');setTimeout(()=>dlg.close(),reduce?0:1100);};
  $('#saveForm').onsubmit=e=>{e.preventDefault();const st={ok:true};const em=$('#sEmail');checkField(st,em,emailOk(em.value.trim()),'Email chưa đúng định dạng, ví dụ ten@gmail.com.');if(!st.ok)return;
    store.set('lu-email',em.value.trim());const opts=$$('input[name=opt]:checked',e.target).map(x=>x.value);
    done('Đã lưu. Ứng dụng email sẽ mở với đăng ký soạn sẵn, bấm Gửi để Nhóm 125 nhận được.');
    mailTeam('Đăng ký nhắc hạn: '+s.name,`Email nhận thông báo: ${em.value.trim()}\nHọc bổng: ${s.name}\nNhận: ${opts.join(', ')||'Đợt mới'}\nNguồn: ${BASE+s.slug}`);};
}
const st={q:'',type:new Set(),country:new Set(),status:new Set(),savedOnly:false,year:null,level:null,hard:false};
function eligible(s){
  if(st.year && !s.years.includes(st.year)) return false;
  if(st.level!==null && s.level>st.level) return false;
  if(s.hard && s.level===0 && !st.hard && (st.year||st.level!==null) && s.id!=='ulis70') return false;
  return true;
}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
function filtered(){
  const q=norm(st.q.trim());
  return SCH.filter(s=>{
    if(q && !norm([s.name,s.org,s.country,s.type,s.who].join(' ')).includes(q)) return false;
    if(st.type.size && !st.type.has(s.type)) return false;
    if(st.country.size && !st.country.has(s.country)) return false;
    if(st.status.size && !st.status.has(status(s).k)) return false;
    if(st.savedOnly && !saved.has(s.id)) return false;
    return eligible(s);
  });
}
const icoColor={'Trao đổi quốc tế':'#2D5875','Du học':'#7E9BB3','Doanh nghiệp, tổ chức':'#9E4848','Khuyến khích và tài trợ của trường':'#18324B'};
function card(s){
  const stt=status(s);
  const dl=s.deadline?`Hạn: ${s.time||''} ${fmt(new Date(s.deadline+'T00:00:00'))}`:'';
  return `<li class="sch" data-id="${s.id}" style="--c:${icoColor[s.type]}">
    <div>
      <div class="sch-head"><h3><button type="button" data-open="${s.id}">${esc(s.name)}</button></h3><span class="val">${esc(s.value)}</span></div>
      <p class="org">${esc(s.org)} · ${esc(s.slots)}</p>
      <p class="who">${esc(s.who)}</p>
      <div class="sch-foot">
        <span style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="status ${stt.c}">${stt.k}</span>${dl?`<span class="deadline">${dl}</span>`:''}</span>
        <span style="display:flex;align-items:center;gap:14px"><span class="more">Xem chi tiết <span class="ar" aria-hidden="true">→</span></span>
        <button class="save" type="button" data-save="${s.id}" aria-pressed="${saved.has(s.id)}" aria-label="Lưu ${esc(s.name)} và nhận nhắc hạn">${saved.has(s.id)?'Đã lưu':'Lưu'}</button></span>
      </div>
    </div></li>`;
}
function openSch(id){
  const s=SCH.find(x=>x.id===id); const stt=status(s); const nc=nextCycle(s);
  openDlg(`${head(s.name,`${s.org} · ${s.type} · ${s.country}`)}
  <div class="dlg-body">
    <div class="facts"><div><small>Giá trị</small><b>${esc(s.value)}</b></div><div><small>Chỉ tiêu</small><b>${esc(s.slots)}</b></div><div><small>Trạng thái</small><b>${stt.k}</b></div>
    <div><small>Đăng thông báo</small><b>${fmt(new Date(s.posted+'T00:00:00'))}</b></div><div><small>Hạn nộp</small><b>${s.deadline?(s.time||'')+' '+fmt(new Date(s.deadline+'T00:00:00')):'Xem thông báo'}</b></div><div><small>Đợt tiếp theo</small><b>${nc?'Dự kiến tháng '+(nc.getMonth()+1)+'/'+nc.getFullYear():'Chưa có'}</b></div></div>
    ${s.note?`<p class="note" style="margin:0 0 8px">${esc(s.note)}</p>`:''}
    <h3>Điều kiện và tiêu chí</h3><ul>${s.cond.map(c=>`<li>${bullet}<span>${esc(c)}</span></li>`).join('')}</ul>
    <h3>Checklist hồ sơ</h3><ul class="check">${s.docs.map((d,i)=>`<li><label><input type="checkbox" id="ck${i}"><span>${esc(d)}</span></label></li>`).join('')}</ul>
    <h3>Cách nộp</h3><p>${esc(s.how)}</p>
    <h3>Kinh nghiệm chuẩn bị</h3><p>Đọc kỹ tên Quỹ và lịch sử của đơn vị cấp trước khi viết bài tìm hiểu; bài phát biểu cảm tưởng nên kể một việc cụ thể bạn đã làm, không liệt kê thành tích. Xem thêm <a class="link" href="bai-viet.html?id=bai-tim-hieu-quy">Bài viết tìm hiểu về Quỹ</a>.</p>
    <div class="dlg-actions">
      <a class="btn" href="${BASE+s.slug}" target="_blank" rel="noopener">Truy cập nguồn chính thức <span class="arr" aria-hidden="true">↗</span></a>
      <button class="btn ghost" id="dSave">${saved.has(s.id)?'Đã lưu':'Lưu và nhận nhắc hạn'}</button>
    </div>
    <p class="verified">Đã đối chiếu với thông báo gốc trên student.ulis.vnu.edu.vn ngày 13/12/2026.</p>
  </div>`);
  $('#dSave').onclick=()=>{if(saved.has(s.id)){saveFlow(s.id);$('#dSave').textContent='Lưu và nhận nhắc hạn';}else saveFlow(s.id);};
}
const list=$('#schList');
if(list){
  let first=true;
  const render=()=>{
    const go=()=>{
      const r=filtered();
      $('#count').textContent=r.length+' chương trình';
      list.innerHTML=r.length?r.map(card).join(''):`<li class="empty"><h3>${st.savedOnly&&!saved.size?'Bạn chưa lưu học bổng nào':'Chưa có học bổng khớp'}</h3><p>${st.savedOnly&&!saved.size?'Bấm "Lưu" trên một học bổng để giữ lại và nhận nhắc hạn qua email.':'Thử bỏ bớt bộ lọc hoặc đổi từ khóa. Học bổng thường mở theo chu kỳ, xem <a class="link" href="#lich">Lịch hạn nộp</a> để biết đợt tiếp theo.'}</p><button class="btn ghost" style="margin-top:20px" onclick="document.getElementById('resetAll').click()">Xóa tất cả bộ lọc</button></li>`;
      list.classList.remove('fading');
    };
    if(first){first=false;list.innerHTML='<li class="skel"></li>'.repeat(4);setTimeout(go,reduce?0:450);return;}
    list.classList.add('fading'); setTimeout(go,reduce?0:160);
    finderOut();
  };
  const chipGroup=(key,vals)=>{
    const box=$(`.chips[data-f="${key}"]`);
    box.innerHTML=vals.map(v=>`<button class="chip" type="button" aria-pressed="false" data-v="${esc(v)}">${esc(v)}</button>`).join('');
    box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const v=b.dataset.v;
      st[key].has(v)?st[key].delete(v):st[key].add(v);b.setAttribute('aria-pressed',st[key].has(v));render();});
  };
  chipGroup('type',TYPES);chipGroup('country',COUNTRIES);chipGroup('status',STATUSES);
  $('#savedCount').textContent=saved.size;
  $('#savedOnly').onclick=e=>{st.savedOnly=!st.savedOnly;e.currentTarget.setAttribute('aria-pressed',st.savedOnly);render();};
  const qIn=$('#q');let qt;
  qIn.addEventListener('input',()=>{$('#searchBox').classList.toggle('has',!!qIn.value);clearTimeout(qt);qt=setTimeout(()=>{st.q=qIn.value;render();},180);});
  $('#qClear').onclick=()=>{qIn.value='';st.q='';$('#searchBox').classList.remove('has');qIn.focus();render();};
  $('#filtersBtn').onclick=e=>{const f=$('#filters');f.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',f.classList.contains('open'));};
  $('#resetAll').onclick=()=>{st.q='';qIn.value='';$('#searchBox').classList.remove('has');['type','country','status'].forEach(k=>st[k].clear());st.savedOnly=false;st.year=null;st.level=null;st.hard=false;
    $$('.hub .chip').forEach(c=>c.setAttribute('aria-pressed','false'));render();};
  function finderOut(){
    const o=$('#finderOut');
    if(!st.year && st.level===null && !st.hard){o.textContent='Chọn ít nhất một mục để bắt đầu.';return;}
    o.innerHTML=`<b>${SCH.filter(eligible).length}</b> chương trình bạn có thể xét. Danh sách bên dưới đã lọc theo lựa chọn này.`;
  }
  $('.finder').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
    if(b.dataset.year){const v=+b.dataset.year;st.year=st.year===v?null:v;$$('[data-year]').forEach(c=>c.setAttribute('aria-pressed',+c.dataset.year===st.year));}
    if(b.dataset.level){const v=+b.dataset.level;st.level=st.level===v?null:v;$$('[data-level]').forEach(c=>c.setAttribute('aria-pressed',+c.dataset.level===st.level));}
    if(b.dataset.hard){st.hard=!st.hard;b.setAttribute('aria-pressed',st.hard);}
    render();});
  list.addEventListener('click',e=>{
    const sv=e.target.closest('[data-save]');
    if(sv){e.stopPropagation();saveFlow(sv.dataset.save,()=>{if(st.savedOnly)render();});return;}
    const li=e.target.closest('.sch'); if(li) openSch(li.dataset.id);
  });
  render();
  if(location.hash.slice(1)&&SCH.some(s=>s.id===location.hash.slice(1)))openSch(location.hash.slice(1));

  /* calendar */
  const tl=$('#timeline'); const start=new Date(TODAY.getFullYear(),TODAY.getMonth()-6,1);
  const short=s=>esc(s.name.replace(/ \d{4}.*$/,'').replace('Học bổng ',''));
  let html='';
  for(let i=0;i<19;i++){
    const m=new Date(start.getFullYear(),start.getMonth()+i,1);
    const same=d=>d&&d.getMonth()===m.getMonth()&&d.getFullYear()===m.getFullYear();
    const isNow=same(TODAY); const items=[];
    SCH.forEach(s=>{
      const d=s.deadline&&new Date(s.deadline+'T00:00:00');
      if(same(d)) items.push(`<button class="dl" data-open="${s.id}">${d.getDate()}/${d.getMonth()+1} · ${short(s)}</button>`);
      const nc=nextCycle(s); if(same(nc)&&nc>TODAY) items.push(`<button class="dl est" data-open="${s.id}">Dự kiến · ${short(s)}</button>`);
    });
    html+=`<div class="month${isNow?' now':''}${items.length?'':' none'}"><b>Tháng ${m.getMonth()+1}</b><span class="yr">${m.getFullYear()}${isNow?' · hiện tại':''}</span>${items.join('')}</div>`;
  }
  tl.innerHTML=html;
  tl.addEventListener('click',e=>{const b=e.target.closest('[data-open]');b&&openSch(b.dataset.open);});
  const nE=$('#nEmail'); nE.value=store.get('lu-email','');
  $('#notify').addEventListener('submit',e=>{e.preventDefault();const v=nE.value.trim(),m=$('#nMsg');
    if(!emailOk(v)){m.className='msg err';m.textContent='Email chưa đúng định dạng, ví dụ ten@gmail.com.';nE.focus();return;}
    store.set('lu-email',v);const names=SCH.filter(s=>saved.has(s.id)).map(s=>s.name);
    m.className='msg ok';m.textContent='Ứng dụng email sẽ mở với đăng ký soạn sẵn, bấm Gửi để Nhóm 125 nhận được.';
    mailTeam('Đăng ký nhận thông báo học bổng',`Email nhận thông báo: ${v}\nNhận: mọi học bổng mới và nhắc trước hạn 7 ngày${names.length?'\nĐặc biệt quan tâm: '+names.join('; '):''}`);});
}

/* ---------------- mentors ---------------- */
const MENT=[
 {i:'MA',n:'Nguyễn Minh Anh',f:'Biên phiên dịch',c:'#2D5875',img:'assets/ulis-dien-gia.jpg',meta:'Ngôn ngữ Anh, QH.2015 · tốt nghiệp 2019',job:'Phiên dịch viên hội nghị tự do',desc:'Sáu năm dịch cabin cho các hội thảo quốc tế. Hỗ trợ các bạn muốn theo nghề dịch: luyện nghe ghi, xây glossary, nhận job đầu tiên.',topics:['Luyện dịch cabin','CV và portfolio dịch','Nhận job đầu tiên'],form:'1:1 và nhóm nhỏ'},
 {i:'HY',n:'Lê Hoàng Yến',f:'Học bổng',c:'#9E4848',img:'assets/ulis-70-nam.jpg',meta:'NN&VH Nhật Bản, QH.2017 · tốt nghiệp 2021',job:'Thạc sĩ Giáo dục tại Nhật Bản',desc:'Từng trượt hai học bổng trước khi đỗ học bổng chính phủ Nhật. Chia sẻ cách viết kế hoạch nghiên cứu và chuẩn bị phỏng vấn.',topics:['Bài luận, kế hoạch nghiên cứu','Phỏng vấn học bổng','Du học Nhật Bản'],form:'1:1'},
 {i:'QB',n:'Phạm Quốc Bảo',f:'Giáo dục',c:'#18324B',img:'assets/workshop-huong-dan.jpg',meta:'Sư phạm Tiếng Anh, QH.2014 · tốt nghiệp 2018',job:'Giáo viên tiếng Anh THPT',desc:'Dạy học tám năm, hướng dẫn sinh viên thực tập sư phạm. Hỗ trợ soạn giáo án, quản lý lớp và định hướng nghề giáo.',topics:['Thực tập sư phạm','Chứng chỉ giảng dạy','Phỏng vấn giáo viên'],form:'Nhóm nhỏ 3-5 người'},
 {i:'NL',n:'Trần Ngọc Linh',f:'Truyền thông',c:'#7E9BB3',img:'assets/workshop-nhom.jpg',meta:'NN&VH Hàn Quốc, QH.2016 · tốt nghiệp 2020',job:'Content lead tại một agency',desc:'Làm truyền thông song ngữ Việt - Hàn. Giúp các bạn dựng portfolio viết, chọn mảng content và chuẩn bị bài test.',topics:['Portfolio viết','Content song ngữ','Thực tập agency'],form:'1:1'},
 {i:'TH',n:'Đỗ Thu Hà',f:'Doanh nghiệp',c:'#2D5875',img:'assets/ulis-career-hub-trao-doi.jpg',meta:'Ngôn ngữ Trung Quốc, QH.2013 · tốt nghiệp 2017',job:'Trưởng phòng xuất nhập khẩu',desc:'Làm việc với đối tác Trung Quốc gần mười năm. Hỗ trợ kỹ năng đàm phán, email thương mại và lộ trình vào doanh nghiệp.',topics:['Email thương mại','Phỏng vấn doanh nghiệp','Ngoại ngữ trong kinh doanh'],form:'Nhóm nhỏ 3-5 người'},
 {i:'ĐM',n:'Vũ Đức Minh',f:'Học bổng',c:'#18324B',img:'assets/sinh-vien-thu-vien.jpg',meta:'Ngôn ngữ Đức, QH.2018 · tốt nghiệp 2022',job:'Học viên thạc sĩ tại Đức',desc:'Đi trao đổi một kỳ rồi quay lại học thạc sĩ. Chia sẻ cách chọn chương trình, xin thư giới thiệu và quản lý mốc thời gian.',topics:['Chọn chương trình','Thư giới thiệu','Lịch nộp hồ sơ'],form:'1:1 và nhóm nhỏ'}
];
if($('#mTabs')){
  const FIELDS=['Tất cả','Học bổng','Biên phiên dịch','Giáo dục','Truyền thông','Doanh nghiệp'];
  let mField='Tất cả',mSel=MENT[0];
  $('#mTabs').innerHTML=FIELDS.map((f,i)=>`<button class="tab" role="tab" aria-selected="${i===0}" data-f="${f}">${f}</button>`).join('');
  const showMentor=m=>{
    mSel=m; const pic=$('#mPic');
    const swap=()=>{$('#mImg').src=m.img;$('#mImg').alt='Ảnh minh họa lĩnh vực '+m.f;$('#mName').textContent=m.n;$('#mMeta').textContent=m.meta;$('#mDesc').textContent=m.desc;
      $('#mFacts').innerHTML=[['Công việc hiện tại',m.job],['Hình thức',m.form],['Lĩnh vực',m.f]].map(([a,b])=>`<li>${bullet}<span><b>${a}:</b> ${esc(b)}</span></li>`).join('');
      $('#mTopics').innerHTML='<b>Có thể hỗ trợ:</b> '+m.topics.join(' · ');pic.style.opacity=1;};
    if(reduce){swap();}else{pic.style.opacity=.3;setTimeout(swap,180);}
    $$('#roster .r-item').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===m.n));
  };
  const renderRoster=()=>{
    const r=MENT.filter(m=>mField==='Tất cả'||m.f===mField);
    $('#roster').innerHTML=r.map(m=>`<button class="r-item" data-n="${m.n}" aria-pressed="${m===mSel}"><span class="av" style="background:${m.c}">${m.i}</span><span><b>${m.n}</b><small>${m.f}</small></span></button>`).join('');
    if(!r.includes(mSel)) showMentor(r[0]);
  };
  $('#mTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;mField=b.dataset.f;$$('#mTabs .tab').forEach(t=>t.setAttribute('aria-selected',t===b));renderRoster();});
  $('#roster').addEventListener('click',e=>{const b=e.target.closest('.r-item');b&&showMentor(MENT.find(m=>m.n===b.dataset.n));});
  renderRoster();showMentor(MENT[0]);
  const connectForm=()=>{const m=mSel;
    openDlg(`${head('Kết nối với '+m.n,m.meta)}
    <div class="dlg-body"><form class="mform" id="mform" novalidate>
      <div class="field"><label class="vis" for="mGoal">Mục tiêu cần hỗ trợ *</label><textarea id="mGoal" required placeholder="Ví dụ: em muốn chuẩn bị hồ sơ học bổng Mitsubishi"></textarea><span class="hint"></span></div>
      <div class="field"><span class="vis" style="font-size:14px;font-weight:600">Hình thức mong muốn *</span><div class="radio-row"><label><input type="radio" name="mf" value="Cố vấn 1:1">Cố vấn 1:1</label><label><input type="radio" name="mf" value="Nhóm nhỏ 3-5 người">Nhóm nhỏ 3-5 người</label><label><input type="radio" name="mf" value="Workshop, tọa đàm">Workshop, tọa đàm</label></div><span class="hint"></span></div>
      <div class="field"><label class="vis" for="mTime">Thời gian phù hợp *</label><select id="mTime" required><option value="">Chọn khung giờ</option><option>Tối ngày thường (19h-21h)</option><option>Sáng cuối tuần</option><option>Chiều cuối tuần</option></select><span class="hint"></span></div>
      <div class="field"><label class="vis" for="mEmail">Email của bạn *</label><input id="mEmail" type="email" required placeholder="ten@gmail.com" value="${esc(store.get('lu-email',''))}"><span class="hint"></span></div>
      <div class="field"><label class="vis" for="mNote">Lời nhắn</label><textarea id="mNote" placeholder="Giới thiệu ngắn về bạn (không bắt buộc)"></textarea></div>
      <div class="dlg-actions" style="margin-top:8px"><button class="btn" type="submit">Gửi yêu cầu kết nối</button><span class="form-msg" id="mOut" aria-live="polite"></span></div>
      <p class="verified">Nhóm 125 chuyển yêu cầu đến mentor trong 2-3 ngày làm việc. Thông tin liên hệ của mentor không hiển thị công khai.</p>
    </form></div>`);
    $('#mform').addEventListener('submit',e=>{e.preventDefault();const f=e.target;const s={ok:true};
      checkField(s,$('#mGoal'),$('#mGoal').value.trim().length>=10,'Viết ít nhất 10 ký tự để mentor hiểu bạn cần gì.');
      const r=f.querySelector('input[name=mf]:checked');checkField(s,f.querySelector('input[name=mf]'),!!r,'Chọn một hình thức.');
      checkField(s,$('#mTime'),!!$('#mTime').value,'Chọn khung giờ phù hợp.');
      checkField(s,$('#mEmail'),emailOk($('#mEmail').value.trim()),'Email chưa đúng định dạng.');
      if(!s.ok)return;store.set('lu-email',$('#mEmail').value.trim());
      $('#mOut').className='form-msg ok';$('#mOut').style.color='#1F5130';$('#mOut').textContent='Ứng dụng email sẽ mở với yêu cầu soạn sẵn, bấm Gửi để hoàn tất.';
      mailTeam('Kết nối mentor: '+m.n,`Mentor: ${m.n} (${m.f})\nMục tiêu: ${$('#mGoal').value.trim()}\nHình thức: ${r.value}\nThời gian: ${$('#mTime').value}\nEmail: ${$('#mEmail').value.trim()}\nLời nhắn: ${$('#mNote').value.trim()||'(không có)'}`);});
  };
  $('#mProfile').onclick=()=>{const m=mSel;openDlg(`${head(m.n,m.meta)}
    <div class="dlg-body"><div class="facts"><div><small>Lĩnh vực</small><b>${m.f}</b></div><div><small>Công việc</small><b>${esc(m.job)}</b></div><div><small>Hình thức</small><b>${m.form}</b></div></div>
    <p>${esc(m.desc)}</p><h3>Chủ đề có thể hỗ trợ</h3><ul>${m.topics.map(t=>`<li>${bullet}<span>${t}</span></li>`).join('')}</ul>
    <p class="verified">Thông tin liên hệ cá nhân của mentor không hiển thị công khai. Nhóm sẽ chuyển yêu cầu khi bạn gửi form kết nối.</p>
    <div class="dlg-actions"><button class="btn" id="goConnect">Kết nối ngay</button></div></div>`);$('#goConnect').onclick=()=>{dlg.close();connectForm();};};
  $('#mConnect').onclick=connectForm;

  const TPL={
 'Mở lời':{vi:'Chào anh/chị [tên],\n\nEm là [tên], sinh viên năm [x] ngành [ngành] tại ULIS. Em biết đến anh/chị qua ULIS LinkUp và rất ấn tượng với [điều cụ thể].\n\nEm có thể xin anh/chị khoảng 15 phút để hỏi về [chủ đề] được không ạ? Em xin cảm ơn anh/chị.',
          en:'Dear [name],\n\nMy name is [name], a [year]-year [major] student at ULIS. I found your profile on ULIS LinkUp and was impressed by [something specific].\n\nWould you have about 15 minutes to share your experience with [topic]? Thank you for considering my request.'},
 'Giới thiệu bản thân':{vi:'Em xin giới thiệu thêm: em đang [mục tiêu, ví dụ chuẩn bị học bổng Posco]. Hiện em đã [việc đã làm] nhưng còn băn khoăn ở [điểm khó].\n\nEm gửi kèm CV ngắn để anh/chị tiện tham khảo ạ.',
          en:'A little about me: I am currently [goal, e.g. preparing for the Posco scholarship]. So far I have [what you have done], but I am unsure about [specific difficulty].\n\nI have attached a short CV for your reference.'},
 'Xin tư vấn':{vi:'Em có hai câu hỏi cụ thể ạ:\n1. [câu hỏi 1]\n2. [câu hỏi 2]\n\nAnh/chị có thể trả lời qua tin nhắn hoặc hẹn một buổi gọi ngắn vào [thời gian], tùy anh/chị thuận tiện ạ.',
          en:'I have two specific questions:\n1. [question 1]\n2. [question 2]\n\nI would be happy to read your reply by message or join a short call at [time], whichever suits you best.'},
 'Cảm ơn sau buổi gặp':{vi:'Em cảm ơn anh/chị đã dành thời gian hôm [ngày]. Lời khuyên về [điều cụ thể] giúp em rất nhiều, em sẽ [việc sẽ làm tiếp].\n\nEm sẽ cập nhật kết quả với anh/chị ạ.',
          en:'Thank you for your time on [date]. Your advice on [specific point] was very helpful, and I will [next step].\n\nI will keep you updated on how it goes.'}
};
  let tplK='Mở lời',tplL='vi';
  $('#tplTabs').innerHTML=Object.keys(TPL).map((k,i)=>`<button class="tab" role="tab" aria-selected="${i===0}" data-k="${k}">${k}</button>`).join('');
  const showTpl=()=>{$('#tplText').textContent=TPL[tplK][tplL];};
  $('#tplTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;tplK=b.dataset.k;$$('#tplTabs .tab').forEach(t=>t.setAttribute('aria-selected',t===b));showTpl();});
  $$('[data-lang]').forEach(b=>b.onclick=()=>{tplL=b.dataset.lang;$$('[data-lang]').forEach(c=>c.setAttribute('aria-pressed',c===b));showTpl();});
  $('#copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText(TPL[tplK][tplL]);$('#copyMsg').textContent='Đã sao chép vào bộ nhớ tạm.';}catch{$('#copyMsg').textContent='Trình duyệt chặn sao chép, hãy bôi đen và sao chép thủ công.';}};
  showTpl();
}

/* ---------------- shared join form (buddy, career, events) ---------------- */
function joinForm(title,sub,subject){
  openDlg(`${head(title,sub)}<div class="dlg-body"><form class="mform" id="jform" novalidate>
    <div class="field"><label class="vis" for="jName">Họ tên *</label><input id="jName" required autocomplete="name"><span class="hint"></span></div>
    <div class="field"><label class="vis" for="jMajor">Khoa, khóa *</label><input id="jMajor" required placeholder="Ví dụ: NN&VH Nhật Bản, QH.2024"><span class="hint"></span></div>
    <div class="field"><label class="vis" for="jMail">Email *</label><input id="jMail" type="email" required autocomplete="email" value="${esc(store.get('lu-email',''))}"><span class="hint"></span></div>
    <div class="field"><label class="vis" for="jNote">Câu hỏi hoặc lời nhắn</label><textarea id="jNote" placeholder="Không bắt buộc"></textarea></div>
    <div class="dlg-actions"><button class="btn" type="submit">Xác nhận đăng ký</button><span class="form-msg" id="jOut" aria-live="polite"></span></div></form></div>`);
  $('#jform').onsubmit=ev=>{ev.preventDefault();const s={ok:true};
    checkField(s,$('#jName'),$('#jName').value.trim().length>1,'Nhập họ tên.');
    checkField(s,$('#jMajor'),$('#jMajor').value.trim().length>1,'Nhập khoa và khóa của bạn.');
    checkField(s,$('#jMail'),emailOk($('#jMail').value.trim()),'Email chưa đúng định dạng.');
    if(!s.ok)return;store.set('lu-email',$('#jMail').value.trim());
    $('#jOut').style.color='#1F5130';$('#jOut').textContent='Ứng dụng email sẽ mở với đăng ký soạn sẵn, bấm Gửi để hoàn tất.';
    mailTeam(subject+': '+title,`Họ tên: ${$('#jName').value.trim()}\nKhoa, khóa: ${$('#jMajor').value.trim()}\nEmail: ${$('#jMail').value.trim()}\nLời nhắn: ${$('#jNote').value.trim()||'(không có)'}`);};
}

/* ---------------- buddy & career ---------------- */
const BC={
 buddy:{label:'Study Buddy',cta:'Đăng tin tìm Buddy',join:'Xin tham gia nhóm',items:[
  {t:'Nhóm luyện IELTS Writing 7.0',d:'Ba bạn năm 2 tìm thêm hai người, chữa bài cho nhau mỗi thứ Tư.',more:'Mỗi buổi 90 phút: 30 phút viết Task 2 theo đề chung, 60 phút đổi bài và chấm theo bốn tiêu chí. Nhóm học ở tầng 3 thư viện.',m:'Ngôn ngữ Anh · Tối thứ Tư',img:'assets/hoc-bai.jpg'},
  {t:'Săn học bổng Nhật Bản 2027',d:'Cùng chuẩn bị Yamada, Mitsubishi đợt cuối năm: đọc thông báo, góp ý bài luận.',more:'Nhóm chia việc theo tuần: tuần đầu đọc thông báo các năm trước, tuần hai viết bài tìm hiểu về Quỹ, tuần ba góp ý chéo bài phát biểu cảm tưởng.',m:'NN&VH Nhật Bản · Online',w:1,img:'assets/workshop-nhom.jpg'},
  {t:'Bạn học HSK 5',d:'Tìm một bạn cùng ôn HSK 5 trước tháng 3, học ở thư viện sau giờ chiều.',more:'Ôn theo bộ đề chính thức, mỗi tuần một đề đầy đủ và một buổi luyện viết.',m:'Ngôn ngữ Trung · Thư viện',img:'assets/so-tay-tai-lieu.jpg'},
  {t:'Đọc sách tiếng Pháp',d:'Mỗi tháng một cuốn ngắn, gặp nhau trao đổi bằng tiếng Pháp.',more:'Tháng này nhóm đọc một tuyển tập truyện ngắn, gặp nhau chiều Chủ nhật cuối tháng.',m:'NN&VH Pháp · Cuối tuần',img:'assets/sach.jpg'},
  {t:'Luyện nói tiếng Hàn',d:'Nhóm nhỏ luyện TOPIK nói, mỗi buổi 45 phút theo chủ đề.',more:'Mỗi buổi một chủ đề quen thuộc trong đề TOPIK, ghi âm và nghe lại để sửa phát âm.',m:'NN&VH Hàn Quốc · Online',img:'assets/sinh-vien-thu-vien.jpg'}]},
 intl:{label:'International Connection',cta:'Đăng ký tham gia cộng đồng',join:'Đăng ký tham gia',items:[
  {t:'Language exchange Việt - Nhật',d:'Ghép cặp với sinh viên Nhật đang học tiếng Việt, 30 phút mỗi thứ tiếng.',more:'Ghép cặp theo trình độ và sở thích, gặp trực tiếp tại ULIS Career Hub hoặc gọi video.',m:'Hằng tuần · Trực tiếp',w:1,img:'assets/ulis-career-hub-trao-doi.jpg'},
  {t:'Buddy cho sinh viên trao đổi',d:'Đón và hướng dẫn sinh viên quốc tế tuần đầu: thủ tục, ăn ở, đi lại.',more:'Buddy nhận tài liệu hướng dẫn và một buổi tập huấn ngắn trước khi đón bạn quốc tế.',m:'Đầu mỗi học kỳ',img:'assets/ulis-career-hub.jpg'},
  {t:'Câu lạc bộ hội thoại tiếng Anh',d:'Thảo luận theo chủ đề cùng sinh viên quốc tế tại ULIS.',more:'Mỗi tuần một chủ đề thời sự, chia nhóm 5-6 người, có điều phối viên.',m:'Tối thứ Sáu',img:'assets/workshop-huong-dan.jpg'},
  {t:'Văn hóa Hàn trong một buổi chiều',d:'Giao lưu ẩm thực và trò chơi dân gian với sinh viên Hàn Quốc.',more:'Tổ chức theo đợt, đăng ký trước để nhóm chuẩn bị nguyên liệu và dụng cụ.',m:'Theo đợt',img:'assets/ulis-sinh-vien-hoi-truong.jpg'},
  {t:'Viết thư cho bạn ở Đức',d:'Trao đổi thư bằng tiếng Đức và tiếng Việt với sinh viên đối tác.',more:'Hai tuần một lá thư, có gợi ý chủ đề và người góp ý ngữ pháp.',m:'Hai tuần một lần',img:'assets/so-tay-tai-lieu.jpg'}]},
 career:{label:'Career Opportunities',cta:'Gửi CV cho Nhóm 125',join:'Ứng tuyển qua Nhóm 125',items:[
  {t:'Thực tập biên dịch',d:'Công ty dịch thuật cần thực tập sinh Anh - Việt, 3 tháng, có hướng dẫn.',more:'Yêu cầu sinh viên năm 3, năm 4, làm bài test dịch 300 từ. Có hỗ trợ chi phí đi lại.',m:'Biên phiên dịch · Bán thời gian',img:'assets/hoc-bai.jpg'},
  {t:'Trợ giảng tiếng Anh thiếu nhi',d:'Trung tâm ngoại ngữ tuyển trợ giảng ca tối và cuối tuần.',more:'Hỗ trợ giáo viên chính trong lớp 8-12 học viên, được đào tạo phương pháp trước khi nhận lớp.',m:'Giáo dục · Bán thời gian',w:1,img:'assets/workshop-huong-dan.jpg'},
  {t:'Content tiếng Nhật',d:'Agency cần cộng tác viên viết nội dung song ngữ Việt - Nhật.',more:'Viết 4-6 bài mỗi tháng, làm việc từ xa, nhận bài test qua email.',m:'Truyền thông · Cộng tác',img:'assets/so-tay-tai-lieu.jpg'},
  {t:'Trợ lý xuất nhập khẩu',d:'Doanh nghiệp thương mại tuyển trợ lý biết tiếng Trung, sinh viên năm cuối.',more:'Làm việc với chứng từ và email đối tác, ưu tiên bạn có HSK 4 trở lên.',m:'Doanh nghiệp · Toàn thời gian',img:'assets/ulis-career-hub-trao-doi.jpg'},
  {t:'Thực tập điều phối sự kiện',d:'Hỗ trợ tổ chức hội thảo quốc tế, cần tiếng Anh giao tiếp tốt.',more:'Tham gia chuẩn bị, đón khách và điều phối tại hội trường trong mùa hội thảo.',m:'Sự kiện · Thực tập',img:'assets/hoi-truong-seminar.jpg'}]}
};
if($('#bcGrid')){
  const tileCls=['f1','f2','f3'];
  const renderBC=k=>{
    const g=$('#bcGrid');const data=BC[k];
    const draw=()=>{const items=[...data.items];const wi=items.findIndex(x=>x.w);if(wi>0){const [w]=items.splice(wi,1);items.splice(1,0,w);}
      g.innerHTML=items.map((it,i)=>`<article class="spec${it.w?' wide':''}"><button class="tilebox ${tileCls[i%3]}" aria-label="Xem: ${esc(it.t)}" data-k="${k}" data-t="${esc(it.t)}"><img src="${it.img}" alt="" loading="lazy"><span class="tag">${esc(data.label)}</span></button><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p><span class="meta">${esc(it.m)}</span></article>`).join('');
      g.classList.remove('fading');};
    $('#bcCta').textContent=data.cta;$('#bcCta').dataset.k=k;
    if(reduce){draw();return;} g.classList.add('fading');setTimeout(draw,170);
  };
  $('#bcTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;$$('#bcTabs .tab').forEach(t=>t.setAttribute('aria-selected',t===b));renderBC(b.dataset.k);});
  $('#bcGrid').addEventListener('click',e=>{const b=e.target.closest('.tilebox');if(!b)return;const a=b.closest('.spec');const it=BC[b.dataset.k].items.find(x=>x.t===b.dataset.t);
    openDlg(`${head(it.t,it.m)}<div class="dlg-body"><img src="${it.img}" alt="" style="width:100%;aspect-ratio:16/8;object-fit:cover;margin-bottom:20px"><p>${esc(it.d)}</p>${it.more?`<p style="margin-top:12px">${esc(it.more)}</p>`:''}<div class="dlg-actions"><button class="btn" id="bcJoin">${BC[b.dataset.k].join}</button></div></div>`);
    $('#bcJoin').onclick=()=>joinForm(it.t,it.m,BC[b.dataset.k].label);});
  $('#bcCta').onclick=e=>{e.preventDefault();const k=e.currentTarget.dataset.k||'buddy';joinForm(BC[k].cta,'Nhóm 125 sẽ liên hệ lại qua email trong 2-3 ngày.',BC[k].label);};
  renderBC('buddy');
}

/* ---------------- resources ---------------- */
const RES=[
 {c:'Scholarship Tips',items:[
  {id:'doc-thong-bao-5-phut',t:'Đọc một thông báo học bổng trong 5 phút',d:'Bốn dòng cần tìm trước tiên: đối tượng, giá trị, chỉ tiêu, hạn nộp và hình thức nộp.',a:'Nhóm 125',dt:'02/12/2026',min:4,img:'assets/so-tay-tai-lieu.jpg',
   tips:['Đọc mục "Đối tượng" trước để biết mình có đủ điều kiện không.','Ghi hạn nộp vào lịch kèm giờ, nhiều đợt hết hạn lúc 11h30 hoặc 15h00.','Xem nộp bản cứng hay bản mềm: bản cứng cần thời gian xin dấu.'],
   body:[['Bắt đầu từ đối tượng',['Một thông báo học bổng của Phòng Đào tạo và Người học thường dài hai đến ba trang, nhưng chỉ có vài dòng quyết định bạn có nên đọc tiếp hay không. Dòng đầu tiên cần tìm là đối tượng: năm học, ngành, mức học lực và rèn luyện tối thiểu.','Nếu bạn chưa đủ điều kiện, hãy ghi lại tên học bổng và tháng đăng thông báo. Phần lớn chương trình doanh nghiệp mở lại vào cùng thời điểm mỗi năm, nên năm sau bạn sẽ có thời gian chuẩn bị.']],
    ['Giá trị và chỉ tiêu nói gì',['Giá trị cho biết học bổng đáng bao nhiêu công sức, còn chỉ tiêu cho biết cơ hội. Một học bổng 200 USD với sáu suất có thể dễ đạt hơn một học bổng 1.200 USD chỉ có một suất.','Nhìn thêm phần ưu tiên: cán bộ lớp, Đoàn - Hội, nghiên cứu khoa học hay hoàn cảnh khó khăn. Đây là gợi ý về những gì hội đồng muốn đọc trong hồ sơ của bạn.']],
    ['Hạn nộp và cách nộp',['Ghi hạn nộp kèm giờ cụ thể vào lịch điện thoại ngay khi đọc. Nhiều đợt kết thúc lúc 11h30 hoặc 15h00 chứ không phải cuối ngày.','Kiểm tra hồ sơ nộp bản cứng tại phòng 106 nhà A1 hay bản mềm qua biểu mẫu. Bản cứng cần thêm thời gian xin xác nhận bảng điểm, vì vậy hãy bắt đầu sớm ít nhất ba ngày.']]]},
  {id:'chon-hoc-bong-vua-suc',t:'Chọn học bổng vừa sức',d:'So chỉ tiêu và yêu cầu để không dồn sức vào một suất duy nhất.',a:'Nhóm 125',dt:'25/11/2026',min:3,img:'assets/sinh-vien-thu-vien.jpg',
   tips:['Học bổng 06 suất dễ hơn học bổng 01 suất có cùng điều kiện.','Ưu tiên chương trình đúng ngành, đúng ngôn ngữ bạn học.','Mỗi kỳ nộp 2-3 hồ sơ thay vì một.'],
   body:[['Đừng chỉ nhìn số tiền',['Học bổng có giá trị cao thường có ít suất và nhiều người nộp. Khi mới bắt đầu, một học bổng vừa sức giúp bạn có kinh nghiệm viết hồ sơ và một dòng thành tích cho lần sau.']],
    ['Tìm điểm khớp với bạn',['Các quỹ Nhật Bản, Hàn Quốc thường ưu tiên sinh viên học ngôn ngữ của nước đó. Nếu bạn học tiếng Nhật, Yamada và Mitsubishi là nơi hồ sơ của bạn có lợi thế tự nhiên.','Học bổng dành cho sinh viên có hoàn cảnh khó khăn xét khác với học bổng học tập. Hãy đọc kỹ phần ưu tiên để biết hồ sơ nào được chú ý.']],
    ['Chia rủi ro',['Mỗi học kỳ, chọn hai đến ba học bổng có hạn nộp cách nhau. Bạn tái sử dụng được bản tự giới thiệu và bảng điểm, chỉ cần viết lại bài tìm hiểu về Quỹ cho từng chương trình.']]]}]},
 {c:'Application Guide',items:[
  {id:'bai-tim-hieu-quy',t:'Bài viết tìm hiểu về Quỹ',d:'Yamada, Pony Chung, K-T đều yêu cầu bài này. Cách viết để không giống bản sao Wikipedia.',a:'Nhóm 125',dt:'20/11/2026',min:5,img:'assets/sach.jpg',
   tips:['Mở đầu bằng lý do Quỹ được thành lập, không phải năm thành lập.','Nối giá trị của Quỹ với một việc bạn đã làm.','1-2 trang A4 là đủ, khuyến khích dịch sang ngôn ngữ của Quỹ.'],
   body:[['Hội đồng muốn đọc gì',['Bài tìm hiểu về Quỹ không phải bài kiểm tra kiến thức. Hội đồng muốn biết bạn hiểu vì sao Quỹ tồn tại và bạn chia sẻ giá trị nào với họ.']],
    ['Cấu trúc ba phần',['Phần một: người sáng lập và lý do thành lập Quỹ, viết trong một đoạn ngắn. Phần hai: các hoạt động của Quỹ tại Việt Nam và ở ULIS. Phần ba: một việc bạn đã làm cho thấy bạn sống đúng tinh thần đó.','Mỗi phần nên có một chi tiết cụ thể: một con số, một tên chương trình, một sự kiện bạn đã tham gia.']],
    ['Ngôn ngữ của bài',['Nhiều thông báo khuyến khích dịch bài sang tiếng Anh hoặc tiếng Nhật. Nếu bạn học ngôn ngữ của Quỹ, đây là cơ hội thể hiện năng lực. Nhờ một anh chị khóa trên đọc lại bản dịch trước khi nộp.']]]},
  {id:'bai-phat-bieu-cam-tuong',t:'Bài phát biểu cảm tưởng',d:'Một câu chuyện cụ thể thắng một danh sách thành tích.',a:'Nhóm 125',dt:'18/11/2026',min:4,img:'assets/hoc-bai.jpg',
   tips:['Kể một khó khăn và cách bạn vượt qua.','Nói rõ học bổng sẽ được dùng vào việc gì.','Kết bằng điều bạn muốn đóng góp lại.'],
   body:[['Chọn một câu chuyện',['Hội đồng đọc hàng chục bài liệt kê giải thưởng. Bài được nhớ là bài kể một khoảnh khắc: lần đầu đứng lớp gia sư, một mùa hè làm thêm, một dự án nhóm suýt thất bại.']],
    ['Nói về kế hoạch',['Nói rõ bạn sẽ dùng học bổng vào việc gì: học phí, một khóa luyện thi, sách chuyên ngành hay chi phí trao đổi. Kế hoạch cụ thể cho thấy bạn đã nghĩ kỹ.']],
    ['Kết bài',['Kết bằng điều bạn muốn làm lại cho cộng đồng: hướng dẫn khóa dưới, tham gia hoạt động của Quỹ, chia sẻ kinh nghiệm trên ULIS LinkUp.']]]},
  {id:'cv-mot-trang',t:'CV một trang cho học bổng',d:'Cấu trúc: học tập, nghiên cứu, hoạt động, kỹ năng. Mỗi dòng có con số.',a:'Nhóm 125',dt:'10/11/2026',min:4,img:'assets/so-tay-tai-lieu.jpg',
   tips:['Đặt GPA và điểm rèn luyện lên đầu.','Hoạt động Đoàn - Hội ghi vai trò, không chỉ tên.','Dùng một phông chữ, một cỡ chữ cho nội dung.'],
   body:[['Thứ tự các mục',['Học tập đứng đầu: GPA, điểm rèn luyện, chứng chỉ ngoại ngữ. Tiếp theo là nghiên cứu khoa học nếu có, rồi hoạt động và kỹ năng.']],
    ['Mỗi dòng một con số',['Thay vì "tham gia câu lạc bộ tiếng Anh", hãy viết "điều phối 12 buổi hội thoại cho 40 thành viên". Con số giúp người đọc hình dung việc bạn làm.']],
    ['Giữ trong một trang',['Học bổng cấp đại học hiếm khi cần CV dài. Cắt những dòng không liên quan đến tiêu chí của học bổng đang nộp.']]]},
  {id:'xin-thu-gioi-thieu',t:'Xin thư giới thiệu',d:'Hỏi thầy cô sớm hai tuần và gửi kèm bản tóm tắt về bạn.',a:'Nhóm 125',dt:'05/11/2026',min:3,img:'assets/ulis-dien-gia.jpg',
   tips:['Chọn người hiểu bạn, không chỉ người có chức danh.','Gửi CV và mục tiêu học bổng kèm lời nhờ.','Nhắc nhẹ trước hạn 3 ngày và cảm ơn sau khi nộp.'],
   body:[['Chọn người viết',['Một thầy cô đã dạy bạn hai học phần và biết bài tiểu luận của bạn viết được thư có chi tiết hơn một người chỉ biết tên bạn.']],
    ['Cách nhờ',['Gửi email ngắn, nêu học bổng, hạn nộp, và đính kèm CV cùng một đoạn về điều bạn muốn thư nhấn mạnh. Hỏi trước ít nhất hai tuần.']],
    ['Sau khi nộp',['Cảm ơn thầy cô và báo kết quả, dù đỗ hay trượt. Đó là cách giữ mối quan hệ cho những lần nhờ sau.']]]}]},
 {c:'Study Hacks',items:[
  {id:'giu-diem-kha',t:'Giữ điểm khá suốt năm',d:'Phần lớn học bổng xét kết quả cả năm học, không chỉ một kỳ.',a:'Nhóm 125',dt:'28/10/2026',min:3,img:'assets/hoc-bai.jpg',
   tips:['Đăng ký đủ 15 tín chỉ mỗi kỳ để đủ điều kiện khuyến khích học tập.','Không bỏ bài kiểm tra giữa kỳ: điểm lần một mới được tính.','Theo dõi điểm rèn luyện như theo dõi GPA.'],
   body:[['Vì sao cả năm quan trọng',['Yamada, Pony Chung hay Posco đều xét kết quả học tập và rèn luyện của cả năm học trước. Một học kỳ trượt có thể khiến bạn lỡ cả một mùa học bổng.']],
    ['Đủ tín chỉ',['Học bổng khuyến khích học tập yêu cầu tối thiểu 15 tín chỉ trong kỳ, không tính học lại và cải thiện. Lên kế hoạch đăng ký học phần ngay từ đầu kỳ.']],
    ['Điểm rèn luyện',['Tham gia hoạt động của lớp, khoa và Đoàn - Hội đều đặn. Nhiều bạn có GPA cao nhưng mất học bổng vì điểm rèn luyện chỉ đạt khá.']]]},
  {id:'lich-tuan-sinh-vien-ngon-ngu',t:'Lịch tuần cho sinh viên ngôn ngữ',d:'Chia giờ cho kỹ năng nghe nói hằng ngày và đọc viết theo khối.',a:'Nhóm 125',dt:'15/10/2026',min:3,img:'assets/sinh-vien-thu-vien.jpg',
   tips:['30 phút nghe mỗi sáng trên đường đến trường.','Gom bài viết vào hai buổi cố định.','Một buổi mỗi tuần để ôn lại từ vựng.'],
   body:[['Nghe nói mỗi ngày',['Kỹ năng nghe và nói cần tiếp xúc đều đặn hơn là học dồn. Ba mươi phút podcast trên đường đến trường hiệu quả hơn ba tiếng vào cuối tuần.']],
    ['Đọc viết theo khối',['Viết cần thời gian tập trung dài. Chọn hai buổi cố định trong tuần, tắt thông báo điện thoại và viết trọn một bài.']],
    ['Ôn từ vựng',['Dành một buổi mỗi tuần để ôn lại từ mới, dùng thẻ ghi nhớ hoặc ứng dụng lặp lại ngắt quãng.']]]}]},
 {c:'Career Orientation',items:[
  {id:'nganh-ngon-ngu-den-nghe-nghiep',t:'Từ ngành ngôn ngữ đến nghề nghiệp',d:'Năm hướng phổ biến của cựu sinh viên ULIS và kỹ năng mỗi hướng cần.',a:'Nhóm 125',dt:'08/10/2026',min:5,img:'assets/ulis-career-hub.jpg',
   tips:['Biên phiên dịch: tốc độ và vốn chuyên ngành.','Giáo dục: chứng chỉ giảng dạy và kinh nghiệm đứng lớp.','Truyền thông, doanh nghiệp: portfolio và ngoại ngữ thứ hai.'],
   body:[['Năm hướng đi',['Cựu sinh viên ULIS thường đi theo năm hướng: biên phiên dịch, giáo dục, truyền thông, doanh nghiệp có yếu tố nước ngoài và nghiên cứu sau đại học.']],
    ['Kỹ năng cho mỗi hướng',['Biên phiên dịch cần tốc độ và vốn từ chuyên ngành. Giáo dục cần chứng chỉ giảng dạy và giờ đứng lớp. Truyền thông cần portfolio. Doanh nghiệp đánh giá cao ngoại ngữ thứ hai và kỹ năng văn phòng.']],
    ['Bắt đầu từ năm hai',['Năm hai là lúc thử một công việc bán thời gian hoặc dự án nhỏ để biết mình hợp hướng nào. ULIS Career Hub và mục Career Opportunities trên LinkUp là nơi bắt đầu.']]]},
  {id:'phong-van-ngoai-ngu',t:'Phỏng vấn bằng ngoại ngữ',d:'Chuẩn bị ba câu chuyện dùng được cho mọi câu hỏi hành vi.',a:'Nhóm 125',dt:'01/10/2026',min:4,img:'assets/workshop-huong-dan.jpg',
   tips:['Một lần làm việc nhóm, một lần thất bại, một lần chủ động.','Kể theo trình tự tình huống, việc làm, kết quả.','Luyện to thành tiếng, ghi âm và nghe lại.'],
   body:[['Ba câu chuyện',['Phần lớn câu hỏi hành vi xoay quanh làm việc nhóm, xử lý thất bại và chủ động. Chuẩn bị sẵn ba câu chuyện thật của bạn cho ba chủ đề này.']],
    ['Kể có trình tự',['Kể theo tình huống, việc bạn làm và kết quả. Kết quả nên có con số hoặc phản hồi cụ thể.']],
    ['Luyện thành tiếng',['Đọc thầm khác hoàn toàn với nói. Ghi âm câu trả lời, nghe lại và cắt những đoạn lặp.']]]}]},
 {c:'Student Stories',items:[
  {id:'lan-thu-ba-moi-do',t:'Lần thứ ba mới đỗ',d:'Trượt hai học bổng trước khi đỗ, và điều đã thay đổi trong hồ sơ.',a:'Phạm Thu Hà, K54 NN&VH Nhật Bản',dt:'20/09/2026',min:5,img:'assets/ulis-70-nam.jpg',
   tips:['Hồ sơ đầu tiên chỉ liệt kê, hồ sơ thứ ba kể chuyện.','Nhờ một anh chị khóa trên đọc giúp bài luận.','Nộp sớm một ngày để kịp sửa lỗi.'],
   body:[['Hai lần trượt',['Năm hai, mình nộp hai học bổng doanh nghiệp Nhật và đều trượt. Hồ sơ khi ấy là một danh sách: giải thưởng, câu lạc bộ, chứng chỉ, nhưng không có câu chuyện nào.']],
    ['Điều đã thay đổi',['Năm ba, một chị khóa trên đọc bài phát biểu cảm tưởng của mình và hỏi: "Em muốn hội đồng nhớ gì về em?". Mình viết lại toàn bộ, kể về mùa hè dạy tiếng Nhật miễn phí cho các em ở quê.']],
    ['Lời khuyên',['Nộp sớm một ngày, vì lần nào mình cũng phát hiện lỗi vào phút cuối. Và đừng ngại nhờ người đi trước đọc bài, đó là lý do mình tham gia làm mentor trên LinkUp.']]]},
  {id:'mot-ky-trao-doi-macau',t:'Một kỳ trao đổi ở Macau',d:'Học phí được miễn, nhưng cần chuẩn bị gì cho chi phí sinh hoạt.',a:'Nguyễn Hải Yến, K55 NN&VH Trung Quốc',dt:'12/09/2026',min:4,img:'assets/sinh-vien-thu-vien.jpg',
   tips:['Lập ngân sách sinh hoạt trước khi đi.','Học bổng IES được nhận sau khi đã nhập học khoảng hai tháng.','Kết bạn với buddy địa phương ngay tuần đầu.'],
   body:[['Trước khi đi',['Chương trình trao đổi miễn học phí tại Đại học Macau, nhưng bạn vẫn đóng học phí tại ULIS và tự lo chi phí sinh hoạt. Mình lập ngân sách cho bốn tháng trước khi nộp hồ sơ.']],
    ['Học bổng IES',['Học bổng IES khoảng 15.000 MOP có số lượng giới hạn và được nhận sau khi nhập học khoảng hai tháng. Hãy chuẩn bị đủ tiền cho hai tháng đầu.']],
    ['Tuần đầu tiên',['Đăng ký buddy địa phương ngay khi đến. Bạn buddy giúp mình làm thẻ, tìm chỗ ăn rẻ và giới thiệu câu lạc bộ trong trường.']]]}]}
];
if($('#resList')){
  $('#catLinks').innerHTML=RES.map((r,i)=>`<a href="#cat${i}">${r.c}</a>`).join('');
  $('#resList').innerHTML=RES.map((r,i)=>`<div class="cat" id="cat${i}"><div class="cat-h" data-r><h3>${r.c}</h3><span>${r.items.length} bài</span></div><ul class="items">${r.items.map((it,j)=>`<li class="item" data-r style="--d:${j%2*80}ms"><a class="thumb" href="bai-viet.html?id=${it.id}" tabindex="-1" aria-hidden="true"><img src="${it.img}" alt="" loading="lazy" width="120" height="120"></a><div><div class="item-h"><h4><a href="bai-viet.html?id=${it.id}">${esc(it.t)}</a></h4></div><span class="by">${esc(it.a)} · ${it.dt} · ${it.min} phút đọc</span><p>${esc(it.d)}</p><a class="more-btn" href="bai-viet.html?id=${it.id}">Đọc thêm <i aria-hidden="true">→</i></a></div></li>`).join('')}</ul></div>`).join('');
}
const article=$('#article');
if(article){
  const all=RES.flatMap(r=>r.items.map(it=>({...it,c:r.c})));
  const id=new URLSearchParams(location.search).get('id');const it=all.find(x=>x.id===id)||all[0];
  document.title=it.t+' | ULIS LinkUp';
  $('#aCat').textContent=it.c;$('#aTitle').textContent=it.t;$('#aMeta').textContent=`${it.a} · ${it.dt} · ${it.min} phút đọc`;
  $('#aImg').src=it.img;$('#aLead').textContent=it.d;
  $('#aBody').innerHTML=it.body.map(([h,p])=>`<h2>${esc(h)}</h2>${p.map(x=>`<p>${esc(x)}</p>`).join('')}`).join('')+`<h2>Ghi nhớ nhanh</h2><ul class="a-tips">${it.tips.map(t=>`<li>${bullet}<span>${esc(t)}</span></li>`).join('')}</ul>`;
  const rel=all.filter(x=>x!==it&&x.c===it.c).concat(all.filter(x=>x.c!==it.c)).slice(0,3);
  $('#aRel').innerHTML=rel.map(r=>`<a class="rel" href="bai-viet.html?id=${r.id}"><img src="${r.img}" alt="" loading="lazy"><span class="small">${esc(r.c)}</span><b>${esc(r.t)}</b></a>`).join('');
}

/* ---------------- events ---------------- */
const EV={
 up:[
  {when:'Thứ Sáu, 8 tháng 1 năm 2027',t:'Tọa đàm: Đọc hiểu thông báo học bổng',w:'Hội trường nhà A1 · Trực tiếp',sp:'Diễn giả: cựu sinh viên nhận học bổng doanh nghiệp',c:'Cách đọc điều kiện, chuẩn bị hồ sơ bản cứng và bản mềm, những lỗi khiến hồ sơ bị loại.',s:'Còn chỗ'},
  {when:'Thứ Bảy, 20 tháng 2 năm 2027',t:'Mentor Day: 1:1 trong 20 phút',w:'ULIS Career Hub · Trực tiếp',sp:'6 mentor theo lĩnh vực',c:'Đăng ký trước một khung giờ, mang theo CV hoặc bản nháp bài luận để được góp ý trực tiếp.',s:'Mở đăng ký'},
  {when:'Thứ Bảy, 6 tháng 3 năm 2027',t:'Workshop: Viết bài luận học bổng Nhật - Hàn',w:'Online qua Google Meet',sp:'Nhóm 125 và khách mời',c:'Thực hành viết bài tìm hiểu về Quỹ và bài phát biểu cảm tưởng, chữa bài theo nhóm nhỏ.',s:'Sắp mở'}],
 past:[
  {when:'15 tháng 10 năm 2025',t:'Kết nối cơ hội học bổng thạc sĩ tại Đài Loan',w:'ULIS Career Hub',sp:'Phòng Đào tạo và Người học cùng Văn phòng Học bổng Giáo dục Quốc tế',c:'Buổi làm việc mở rộng cơ hội học thạc sĩ tại Đài Loan cho sinh viên Khoa NN&VH Trung Quốc và Khoa NN&VH Anh.',url:BASE+'%f0%9f%8e%93-ket-noi-co-hoi-hoc-bong-thac-si-tai-dai-loan-cho-sinh-vien-ulis-%f0%9f%8c%8f/'},
  {when:'25 tháng 9 năm 2025',t:'Trao học bổng KF - Samsung cho 35 sinh viên ULIS',w:'Trường Đại học Ngoại ngữ - ĐHQGHN',sp:'Tin từ Phòng Đào tạo và Người học',c:'35 sinh viên ULIS nhận học bổng KF - Samsung năm 2025.',url:BASE+'trao-hoc-bong-kf-samsung-nam-2025-cho-35-sinh-vien-ulis/'},
  {when:'Tháng 11 năm 2025',t:'Học bổng ULIS 70 năm: Chắp cánh ước mơ xanh',w:'Trường Đại học Ngoại ngữ - ĐHQGHN',sp:'Nhân dịp kỷ niệm 70 năm thành lập Trường',c:'70 sinh viên có hoàn cảnh đặc biệt, vươn lên trong học tập nhận học bổng 5.000.000 đồng.',url:BASE+'70-sinh-vien-co-hoan-canh-dac-biet-vuon-len-trong-hoc-tap-duoc-nhan-hoc-bong-ulis-70-nam-chap-canh-uoc-mo-xanh-nhan-dip-ky-niem-70-nam-thanh-lap-truong/'}]
};
if($('#evList')){
  const renderEv=k=>{const L=$('#evList');const draw=()=>{L.innerHTML=EV[k].map(e=>`<li class="evc"><div><h3>${esc(e.t)}</h3><p class="where">${esc(e.when)} · ${esc(e.w)}</p><p>${esc(e.c)}</p><p class="small" style="margin-top:6px">${esc(e.sp)}</p><div class="act">${k==='up'?`<button class="btn" data-reg="${esc(e.t)}" data-when="${esc(e.when)}">Đăng ký tham gia</button><span class="status">${e.s}</span>`:`<a class="link" href="${e.url}" target="_blank" rel="noopener">Đọc tổng kết trên trang ULIS ↗</a>`}</div></div></li>`).join('');L.classList.remove('fading');};
    if(reduce){draw();return;}L.classList.add('fading');setTimeout(draw,170);};
  $('#evTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;$$('#evTabs .tab').forEach(t=>t.setAttribute('aria-selected',t===b));renderEv(b.dataset.k);});
  $('#evList').addEventListener('click',e=>{const b=e.target.closest('[data-reg]');if(!b)return;joinForm(b.dataset.reg,b.dataset.when,'Đăng ký sự kiện');});
  renderEv('up');
}
if($('#frame')){const imgs=$$('#frame img');let i=0,t;const cap=$('#frameCap');
  const go=n=>{imgs[i].classList.remove('on');i=(n+imgs.length)%imgs.length;imgs[i].classList.add('on');cap.textContent=imgs[i].dataset.cap;};
  const loop=()=>{clearInterval(t);if(!reduce)t=setInterval(()=>{if(!document.hidden)go(i+1)},3500);};
  $('#frame').addEventListener('click',()=>{go(i+1);loop();});$('#frame').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(i+1);loop();}});loop();}

/* ---------------- team, faq ---------------- */
if($('#members')){
  const TEAM=['Trần Hà Trang','Trần Kiều Trang','Trần Mai Trang','Trần Mai Trang','Trần Quỳnh Trang','Trần Thu Trang','Trần Vũ Thu Trang'];
  const tc=['#2D5875','#18324B','#7E9BB3','#2D5875','#9E4848','#18324B','#7E9BB3'];
  $('#members').innerHTML=TEAM.map((n,i)=>{const lead=n==='Trần Thu Trang';const p=n.split(' ');const ini=(p[p.length-2][0]+p[p.length-1][0]).toUpperCase();
    return `<li class="mem${lead?' lead-m':''}" data-r style="--d:${i*60}ms"><span class="av" style="background:${lead?'#9E4848':tc[i]}">${ini}</span><div><b>${n}</b><span>${lead?'Trưởng nhóm, đại diện liên lạc dự án':'Thành viên Nhóm 125'}</span></div></li>`;}).join('');
}
if($('#cards')){
  const FAQ=[
   ['Đối tượng','ULIS LinkUp dành cho ai?','Cho sinh viên ULIS đang tìm học bổng, người hướng dẫn hoặc bạn đồng hành; cho cựu sinh viên muốn chia sẻ kinh nghiệm; và cho đối tác muốn giới thiệu cơ hội phù hợp với sinh viên ngoại ngữ.'],
   ['Chi phí','Sử dụng nền tảng có mất phí không?','Không. ULIS LinkUp là dự án học thuật của Nhóm 125, mọi tính năng đều miễn phí cho sinh viên và mentor.'],
   ['Năm nhất','Sinh viên năm nhất có thể tìm mentor không?','Có. Năm nhất là lúc nên bắt đầu: nhiều học bổng xét kết quả cả năm học, và một người đi trước giúp bạn chuẩn bị từ sớm. Dùng bộ lọc "Năm 1" trong Kho học bổng để xem chương trình bạn có thể xét ngay.'],
   ['Mentor','Làm thế nào để trở thành mentor?','Gửi form ở trang Liên hệ, chọn chủ đề "Đăng ký làm mentor", ghi khóa, ngành và lĩnh vực bạn có thể hỗ trợ. Hồ sơ chỉ được đăng khi bạn đồng ý, và thông tin liên hệ cá nhân không hiển thị công khai.'],
   ['Cập nhật','Làm sao đề xuất hoặc cập nhật thông tin học bổng?','Gửi đường dẫn thông báo chính thức qua form Liên hệ với chủ đề "Đề xuất, cập nhật học bổng". Nhóm đối chiếu với nguồn gốc trước khi đưa lên kho và ghi rõ ngày cập nhật.']
  ];
  const fc=[['#18324B','#FAFAF8'],['#2D5875','#FAFAF8'],['#E9E2D4','#18324B']];
  $('#cards').innerHTML=FAQ.map(([tab,q,a],i)=>`<div class="card${i===0?' open':''}" style="--i:${i};--c:${fc[i%3][0]};--fg:${fc[i%3][1]};z-index:${i};--d:${i*60}ms" data-r><span class="tabcut" aria-hidden="true">${tab}</span><div class="body"><button aria-expanded="${i===0}" aria-controls="fa${i}" id="fq${i}">${q}<span class="pm" aria-hidden="true"></span></button><div class="ans" id="fa${i}" role="region" aria-labelledby="fq${i}"><div><p>${a}</p></div></div></div></div>`).join('');
  $('#cards').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.closest('.card');const was=c.classList.contains('open');
    $$('#cards .card').forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false');});
    if(!was){c.classList.add('open');b.setAttribute('aria-expanded','true');}});
}

/* ---------------- reviews (home) ---------------- */
const REV=[
 {r:5,n:'Nguyễn Thảo Linh',f:'Khoa NN&VH Nhật Bản, năm 3',k:'Kho học bổng',d:'11/2026',c:'#9E4848',q:'Trước đây mình chỉ biết học bổng Yamada khi bạn cùng lớp nộp xong. Giờ mình lưu học bổng và nhận nhắc hạn qua email, năm nay đã kịp nộp cả Yamada lẫn Mitsubishi.'},
 {r:5,n:'Trần Đức Anh',f:'Khoa Ngôn ngữ và Văn hóa Anh, năm 2',k:'Mentor Network',d:'10/2026',c:'#18324B',q:'Buổi cố vấn 1:1 với chị mentor ngành biên phiên dịch giúp mình sửa lại toàn bộ CV. Chị chỉ ra ba dòng thừa mà mình đọc mãi không thấy.'},
 {r:4,n:'Lê Phương Mai',f:'Khoa NN&VH Hàn Quốc, năm 2',k:'Resource Center',d:'11/2026',c:'#2D5875',q:'Bài hướng dẫn viết bài tìm hiểu về Quỹ rất dễ làm theo. Mình mong nhóm thêm nhiều bài mẫu bằng tiếng Hàn hơn nữa.'},
 {r:5,n:'Phạm Minh Châu',f:'Khoa NN&VH Trung Quốc, năm 1',k:'Buddy & Career',d:'12/2026',c:'#7E9BB3',q:'Năm nhất mình chưa quen ai, nhờ mục Study Buddy mà tìm được nhóm ôn HSK 5. Cả nhóm học ở thư viện mỗi chiều thứ Năm.'},
 {r:4,n:'Hoàng Gia Huy',f:'Khoa NN&VH Đức, năm 3',k:'Workshop & Events',d:'10/2026',c:'#9E4848',q:'Workshop đọc thông báo học bổng ngắn gọn và thực tế. Phần hỏi đáp hơi ít thời gian, lần sau mình mong được kéo dài thêm.'},
 {r:5,n:'Vũ Khánh Ngọc',f:'Khoa Sư phạm Tiếng Anh, năm 4',k:'Kho học bổng',d:'09/2026',c:'#2D5875',q:'Bộ lọc theo năm học tiết kiệm cho mình rất nhiều thời gian. Checklist hồ sơ trong từng học bổng giúp mình không quên bảng điểm có xác nhận.'},
 {r:5,n:'Đặng Bảo Ngân',f:'Khoa NN&VH Pháp, năm 2',k:'Mentor Network',d:'12/2026',c:'#18324B',q:'Mẫu tin nhắn How to Reach Out giúp mình bớt ngại khi nhắn cho anh chị khóa trên lần đầu. Anh mentor trả lời ngay trong ngày.'},
 {r:4,n:'Ngô Thanh Tùng',f:'Khoa NN&VH Nga, năm 3',k:'Resource Center',d:'11/2026',c:'#7E9BB3',q:'Bài về phỏng vấn bằng ngoại ngữ có ích khi mình đi phỏng vấn thực tập. Mình mong có thêm phần dành cho ngành tiếng Nga.'}
];
if($('#revList')){
  const stars=n=>`<span class="stars" role="img" aria-label="${n} trên 5 sao">${'★'.repeat(n)}<span class="off">${'★'.repeat(5-n)}</span></span>`;
  const avg=(REV.reduce((a,r)=>a+r.r,0)/REV.length);
  $('#revAvg').textContent=avg.toFixed(1).replace('.',',');$('#revStars').innerHTML=stars(Math.round(avg));$('#revN').textContent=REV.length;
  [5,4,3].forEach(n=>{const c=REV.filter(r=>r.r===n).length;$('#revDist').insertAdjacentHTML('beforeend',`<div class="bar"><dt>${n} sao</dt><dd>${c}</dd><div class="track"><div class="fill" style="--v:${(c/REV.length).toFixed(3)}"></div></div></div>`);});
  const tags=['Tất cả',...new Set(REV.map(r=>r.k))];let tag='Tất cả';
  $('#revTabs').innerHTML=tags.map((t,i)=>`<button class="tab" role="tab" aria-selected="${i===0}" data-k="${t}">${t}</button>`).join('');
  const draw=()=>{$('#revList').innerHTML=REV.filter(r=>tag==='Tất cả'||r.k===tag).map((r,i)=>`<li class="rev${i===0?' big':''}" data-r style="--d:${i%3*70}ms"><div class="rev-top">${stars(r.r)}<span class="small">${r.d}</span></div><blockquote>${esc(r.q)}</blockquote><div class="who"><span class="av" style="background:${r.c}">${r.n.split(' ').slice(-1)[0][0]}</span><span><b>${esc(r.n)}</b><small>${esc(r.f)} · dùng ${esc(r.k)}</small></span></div></li>`).join('');};
  $('#revTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;tag=b.dataset.k;$$('#revTabs .tab').forEach(t=>t.setAttribute('aria-selected',t===b));const L=$('#revList');if(reduce){draw();return;}L.classList.add('fading');setTimeout(()=>{draw();L.classList.remove('fading');},170);});
  draw();
  const rf=$('#revForm');let pick=0;
  $$('#rStars button').forEach(b=>{b.onclick=()=>{pick=+b.dataset.v;$$('#rStars button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v<=pick));};});
  rf.onsubmit=e=>{e.preventDefault();const s={ok:true};const out=$('#rOut');
    if(!pick){s.ok=false;out.className='form-msg err';out.textContent='Chọn số sao trước khi gửi.';return;}
    checkField(s,$('#rText'),$('#rText').value.trim().length>=15,'Viết ít nhất 15 ký tự.');
    if(!s.ok)return;
    out.className='form-msg ok';out.style.color='#1F5130';out.textContent='Cảm ơn bạn. Ứng dụng email sẽ mở với đánh giá soạn sẵn, bấm Gửi để Nhóm 125 nhận được.';
    mailTeam('Đánh giá '+pick+' sao',`Số sao: ${pick}/5\nHọ tên: ${$('#rName').value.trim()||'(ẩn danh)'}\nKhoa: ${$('#rMajor').value.trim()||'(không ghi)'}\nĐánh giá: ${$('#rText').value.trim()}`);};
}

/* ---------------- contact ---------------- */
if($('#contact')){
  $('#contact').addEventListener('submit',e=>{e.preventDefault();const s={ok:true};const out=$('#cOut');
    checkField(s,$('#cEmail'),emailOk($('#cEmail').value.trim()),'Email chưa đúng định dạng, ví dụ ten@gmail.com.');
    checkField(s,$('#cTopic'),!!$('#cTopic').value,'Chọn một chủ đề.');
    checkField(s,$('#cMsg'),$('#cMsg').value.trim().length>=10,'Nội dung cần ít nhất 10 ký tự.');
    if(!s.ok){out.className='form-msg err';out.style.color='#F6C2C2';out.textContent='Kiểm tra lại các ô được đánh dấu.';return;}
    out.className='form-msg ok';out.style.color='';out.textContent='Đã kiểm tra xong. Ứng dụng email của bạn sẽ mở với nội dung soạn sẵn, bấm Gửi để hoàn tất.';
    mailTeam($('#cTopic').value,($('#cName').value.trim()?'Họ tên: '+$('#cName').value.trim()+'\n':'')+'Email: '+$('#cEmail').value.trim()+'\n\n'+$('#cMsg').value.trim());});
  const t=new URLSearchParams(location.search).get('chu-de');if(t){const o=[...$('#cTopic').options].find(x=>x.text===t);if(o)$('#cTopic').value=o.value||o.text;}
}

/* ---------------- header, menu, scroll ---------------- */
const hdr=$('#hdr'),totop=$('#totop');
const onScroll=()=>{const y=scrollY;hdr.classList.toggle('solid',y>40);totop.classList.toggle('show',y>900);};
addEventListener('scroll',onScroll,{passive:true});onScroll();
totop.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
$('#menuBtn').onclick=()=>{const o=document.body.classList.toggle('menu-open');$('#menuBtn').setAttribute('aria-expanded',o);$('#menuBtn').setAttribute('aria-label',o?'Đóng menu':'Mở menu');};

/* reveal */
const rIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rIO.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
const watch=()=>$$('[data-r]:not(.in)').forEach(el=>rIO.observe(el));watch();
new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});

/* counters + bars */
const cIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cIO.unobserve(e.target);const el=e.target,to=+el.dataset.count;if(reduce)return;
  const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1200);const v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(1).replace('.',',')+'%';if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);}),{threshold:.5});
$$('[data-count]').forEach(el=>cIO.observe(el));
const bIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');bIO.unobserve(e.target);}}),{threshold:.3});
$$('.bars').forEach(b=>{if(!b.closest('.collapse'))bIO.observe(b);});
if($('#svBtn'))$('#svBtn').onclick=e=>{const c=$('#svMore');const o=c.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.textContent=o?'Thu gọn kết quả':'Xem kết quả khảo sát';if(o)setTimeout(()=>$('#bars').classList.add('go'),60);};

/* hero: the missing piece settles, photos crossfade */
const miss=$('#missing');
if(miss){
  setTimeout(()=>miss.classList.remove('out'),reduce?0:700);
  miss.addEventListener('click',()=>{if(reduce)return;miss.classList.add('out');setTimeout(()=>miss.classList.remove('out'),650);});
  miss.addEventListener('keydown',e=>{if(e.key==='Enter'){miss.click();}});
  miss.setAttribute('role','button');
  $$('#puzzle .pc').forEach(p=>{if(p===miss)return;const map={'Sinh viên':'ve-du-an.html','Mentor':'mentor.html','Nghề nghiệp':'buddy-career.html'};const k=$('text',p).textContent;p.setAttribute('role','link');p.setAttribute('aria-label',k);
    const go=()=>{location.href=map[k];};p.addEventListener('click',go);p.addEventListener('keydown',e=>{if(e.key==='Enter')go();});});
  const imgs=$$('#heroPhoto img');let i=0;
  if(!reduce)setInterval(()=>{if(document.hidden)return;imgs[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on');$('#heroCap').textContent=imgs[i].dataset.cap;},6000);
}

/* band drift */
const band=$('#bandImg');
if(band&&!reduce){const f=()=>{const r=band.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const p=(innerHeight-r.top)/(innerHeight+r.height);band.style.transform=`translateY(${(-p*15).toFixed(2)}%)`;}};addEventListener('scroll',f,{passive:true});f();}
})();
