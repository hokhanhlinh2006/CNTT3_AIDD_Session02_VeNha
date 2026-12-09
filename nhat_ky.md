# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | B | 18149c8 | [Cần bổ sung] | src/report.js | [Cần bổ sung] | Giữ | Commit 299a487 (`Phần B: Đếm việc quá hạn theo người phụ trách`) sửa `src/report.js` từ commit gốc `18149c8` (commit `18149c8` đã có sẵn `src/filters.js` phần A). Không còn log prompt/chế độ/test của lượt cũ. |
| 2 | C | 299a487 | [Cần bổ sung] | src/tasks.js | [Cần bổ sung] | Giữ | Commit 5f20ec9 (`Phần C: Đổi tên công việc không làm thay đổi dữ liệu gốc`) sửa `src/tasks.js`. Không còn log prompt/chế độ/test của lượt cũ. |
| 3 | A, B, C | 5f20ec9 | [Cần bổ sung] | Không | 14 tests: 12 pass, 2 fail (`test/tabs.test.js` - phần D) | Giữ | Kiểm tra toàn bộ mã nguồn A (`src/filters.js`), B (`src/report.js`), C (`src/tasks.js`) và chạy `npm test`: cả 12 test thuộc A, B, C, `render` đều pass; chỉ 2 test phần D (`src/tabs.js`) fail với `Error: Chưa làm`. |
| 4 | A, B, C | 5f20ec9 | [Cần bổ sung] | Không | Chưa chạy lại (giữ nguyên mã nguồn) | Giữ | Giai đoạn chuẩn bị: kiểm tra thư mục hiện tại không có `.git`, giữ nguyên toàn bộ mã nguồn A, B, C, D, test, `package.json` và `nhat_ky.md` để báo cáo. |
| 5 | A, B, C | 5f20ec9 | [Cần bổ sung] | nhat_ky.md | 14 tests: 12 pass, 2 fail (`test/tabs.test.js` - phần D) | Giữ | Khôi phục lịch sử Git từ `origin/master` (`5f20ec9`); chạy kiểm thử biên cho A, B, C (`ALL_ABC_EDGE_CASES_PASSED`, `TZ_VN_OK`, `TZ_UTC_OK`) đều đạt yêu cầu nên giữ nguyên mã nguồn A, B, C; không sửa `src/tabs.js` (AI-0); cập nhật `nhat_ky.md`. |
| - | D | [Cần bổ sung] | Không dùng agent | [Cần bổ sung: src/tabs.js] | [Cần bổ sung] | [Cần bổ sung] | Phần D (`src/tabs.js`) là AI-0, sinh viên tự hoàn thiện, chạy `npm test` và bổ sung kết quả thực tế trước khi nộp. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

[Cần bổ sung: Không có bản lưu nguyên văn prompt đã gửi cho Phần B tại commit `299a487`.]

### Lượt 2

[Cần bổ sung: Không có bản lưu nguyên văn prompt đã gửi cho Phần C tại commit `5f20ec9`.]

### Lượt 3

```text
Bạn là lập trình viên JavaScript có kinh nghiệm và đang hỗ trợ tôi hoàn thiện bài thực hành môn AI-Driven Software Development (AIDD) – Session 02.

ĐỌC KỸ TOÀN BỘ YÊU CẦU SAU VÀ TUÂN THỦ NGHIÊM NGẶT.

1. BỐI CẢNH

Đây là bài Todo Sprint, làm cá nhân. Dự án hiện tại đã có một phần mã nguồn A, B, C nhưng lần nộp trước chỉ đạt 47/100.

Nhận xét giảng viên:
- Phần A, B, C đã được hiện thực đúng bản chất, xử lý dữ liệu xấu khá tốt.
- Chỉ có 12/14 test có sẵn qua.
- Phần D chưa làm, renderTabs vẫn ném lỗi 'Chưa làm'.
- File nhat_ky.md còn trống nguyên khung.
- Không có bằng chứng về nhật ký khớp với lịch sử Git.

Mục tiêu là hoàn thiện dự án để nộp lại.

2. NGUYÊN TẮC QUAN TRỌNG

- Trước tiên phải kiểm tra toàn bộ cấu trúc thư mục, mã nguồn, test, package.json, nhat_ky.md và lịch sử Git.
- Không tự ý viết lại những phần A, B, C đang hoạt động đúng.
- Không xóa lịch sử Git hiện tại.
- Không reset, rebase, force push hoặc thực hiện lệnh phá hủy lịch sử.
- Không cài thêm package npm.
- Không sửa file test, package.json, src/render.js, src/app.js.
- Không sửa file ngoài phạm vi cho phép.
- Tuyệt đối KHÔNG sửa src/tabs.js và KHÔNG viết phần D. Đây là phần AI-0, sinh viên phải tự viết.
- Không tự tạo bằng chứng, không bịa kết quả test, mã commit, nội dung prompt hoặc chế độ duyệt.
- Không ghi nhật ký giả vờ rằng đã thực hiện một thao tác nếu không có bằng chứng.

3. PHẠM VI PHẦN A – src/filters.js

Hàm filterByStatus(tasks, status):
- 'all': trả tất cả công việc.
- 'active': trả công việc chưa hoàn thành.
- 'done': trả công việc đã hoàn thành.
- Chuẩn hóa status bằng trim và lowercase.
- Status không hợp lệ, undefined, null, số hoặc kiểu dữ liệu khác: trả tất cả.
- Công việc chỉ hoàn thành khi done === true.
- Mọi giá trị done khác true đều là chưa hoàn thành.
- Luôn trả mảng mới.
- Không thay đổi danh sách gốc.
- Giữ nguyên thứ tự phần tử.

4. PHẠM VI PHẦN B – src/report.js

Hàm countOverdueByAssignee(tasks, now):
- Trả object chứa tên người phụ trách và số công việc quá hạn.
- Chỉ đếm việc chưa hoàn thành.
- Công việc phải có due hợp lệ dạng YYYY-MM-DD.
- Due phải trước ngày hiện tại theo giờ máy của now.
- Due đúng hôm nay không phải quá hạn.
- Due trống, null hoặc không có trường due thì bỏ qua.
- Tên assignee phải trim.
- Tên rỗng, null hoặc không có thì dùng 'Chưa giao'.
- Không có việc quá hạn thì trả {}.
- Phải sử dụng đúng thời điểm now truyền vào.
- Xử lý chính xác các thời điểm khác nhau trong ngày và các múi giờ.
- now không hợp lệ phải ném Error với thông báo chính xác: 'Thời điểm không hợp lệ'.
- Không sửa danh sách hoặc các đối tượng đầu vào.

5. PHẠM VI PHẦN C – src/tasks.js

Hàm renameTask(list, id, newTitle):
- Trả về danh sách mới.
- Đổi tiêu đề của đúng công việc có id tương ứng.
- newTitle phải là chuỗi và sau trim không được rỗng.
- Nếu không hợp lệ: Error('Tiêu đề phải là chuỗi khác rỗng').
- Nếu tiêu đề sau trim dài hơn 60 ký tự: Error('Tiêu đề tối đa 60 ký tự').
- Nếu không tìm thấy id: Error('Không có việc ' + id).
- Các trường khác phải giữ nguyên.
- Các công việc khác phải giữ nguyên.
- Không sửa danh sách ban đầu.
- Khi ném lỗi, danh sách gốc không được thay đổi.

6. QUY TRÌNH LÀM VIỆC

Đầu tiên:
- Chạy npm test.
- Chạy git status --short.
- Chạy git log --oneline.
- Đọc các file nguồn và test.
- Báo cáo rõ tình trạng từng phần.

Sau đó, nếu cần sửa A, B hoặc C:
- Mỗi phần phải được xử lý riêng.
- Kiểm tra git status trước khi làm.
- Ghi lại commit trước khi giao.
- Chỉ sửa file thuộc phần đang làm.
- Không giao nhiều phần trong cùng một lượt.
- Sau khi sửa, đọc git diff.
- Chạy npm test.
- Kiểm tra các test cũ và test của phần đang làm.
- Thử thêm dữ liệu xấu, dữ liệu thiếu và trường hợp biên.
- Chỉ commit khi phần đang làm đạt yêu cầu.
- Commit theo định dạng:
  Phần A: ...
  Phần B: ...
  Phần C: ...
- Mỗi commit chỉ chứa file thuộc phần tương ứng và có thể kèm nhat_ky.md.

Mỗi phần tối đa 2 lượt gửi. Không vượt quá giới hạn của đề bài.

7. NHẬT KÝ

File nhat_ky.md phải được hoàn thiện theo đúng khung có sẵn.

Các cột bắt buộc:
Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng

Yêu cầu:
- Chỉ ghi những gì thực sự kiểm chứng được.
- Mã commit lấy từ git log.
- Tên file lấy từ git diff và git status.
- Số test, pass, fail lấy trực tiếp từ npm test.
- Nội dung yêu cầu đã gửi phải là nguyên văn prompt thực tế.
- Chế độ phải đúng với chế độ thực tế đã sử dụng.
- Mỗi phần phải có quyết định cuối là Giữ hoặc Sửa.
- Không tự bịa lại lịch sử nếu không có bằng chứng.
- Nếu thiếu thông tin, đánh dấu rõ để tôi bổ sung.

8. PHẦN D – TUYỆT ĐỐI KHÔNG ĐƯỢC LÀM

Không viết mã, không sửa, không đề xuất bản code hoàn chỉnh cho src/tabs.js.
Không dùng AI để tìm lỗi hoặc hoàn thiện phần D.
Đây là phần tôi phải tự thực hiện theo quy định AI-0.

9. KẾT QUẢ MONG MUỐN

Sau khi hoàn thành các phần được phép:
- A, B, C đúng yêu cầu.
- Không có thay đổi ngoài phạm vi.
- Nhật ký phản ánh đúng những gì đã thực hiện.
- Lịch sử Git rõ ràng.
- Không làm ảnh hưởng phần D mà tôi sẽ tự viết.

Trước tiên hãy kiểm tra dự án và báo cáo tình trạng. Không tự ý sửa ngay khi chưa báo cáo.
```

### Lượt 4

```text
Tôi đã kiểm tra dự án todo-sprint và xác nhận:

- Phần A, B, C hiện tại đúng yêu cầu cốt lõi và đã pass các test tương ứng.
- Tổng test: 12 pass, 2 fail.
- Hai test fail thuộc phần D vì src/tabs.js đang ném Error('Chưa làm').
- nhat_ky.md đang trống phần nội dung nhật ký.
- Thư mục hiện tại không có .git.
- Tôi chưa có bằng chứng về các commit và prompt thực tế của lần làm bài trước.

Hãy thực hiện giai đoạn chuẩn bị theo các quy tắc sau:

1. TUYỆT ĐỐI GIỮ NGUYÊN:
- src/filters.js
- src/report.js
- src/tasks.js
- src/tabs.js
- Toàn bộ test.
- package.json.
- src/render.js.
- src/app.js.

Không sửa hoặc định dạng lại bất kỳ mã nguồn nào.

2. KIỂM TRA GIT:
- Xác nhận lại thư mục hiện tại.
- Kiểm tra có .git hay không.
- Nếu không có .git, kiểm tra xem tôi có bản clone cũ hay không nếu có thể xác định.
- Không tự ý xóa hoặc ghi đè repository cũ.
- Nếu không có repository cũ, báo cáo rằng cần tạo repository mới.

3. NHẬT KÝ:
Đọc nhat_ky.md và giữ nguyên cấu trúc bảng hiện có.
Không tự điền các mã commit giả.
Không bịa prompt đã gửi.
Không bịa chế độ Claude Code.
Không bịa kết quả test trong quá khứ.

Hãy chuẩn bị phần nhật ký cho giai đoạn sửa bài hiện tại. Những thao tác thực sự thực hiện từ bây giờ phải được ghi nhận chính xác.

4. KIỂM TRA PHẦN A, B, C:
Chỉ đọc và xác nhận kết quả hiện tại.
Không bổ sung guard hoặc thay đổi logic khi chưa có bằng chứng về lỗi.

5. PHẦN D:
Không mở nội dung src/tabs.js.
Không đọc test/tabs.test.js.
Không viết mã.
Không tìm lỗi.
Đây là phần AI-0 do tôi tự thực hiện.

6. BÁO CÁO:
Cho tôi biết:
- Có tìm thấy Git cũ không.
- Có cần git init không.
- Những thông tin nào cần tôi cung cấp để ghi nhật ký trung thực.
- Những bước tiếp theo cần thực hiện.

Chưa thực hiện git init hoặc commit nếu chưa báo cáo cho tôi.
```

### Lượt 5

```text
hoàn thiện và đẩy lên link git này cho tôi :https://github.com/hokhanhlinh2006/CNTT3_AIDD_Session02_VeNha
```
