# 🚀 Front-End Interview

Front-End Interview: Xây dựng website ReactJS về Quản lý dánh sách công việc (Task). Giao diện được tham khảo từ Github Issues.

## 🌟 Features

- ✔️ Thêm, xóa, cập nhật các Task
- ✔️ Lọc Task theo trạng thái
- ✔️ Tìm kiếm Task
- ✔️ Có Dashboard theo dõi tiến trình
- ✔️ Thêm các subTask bên trong Task
- ✔️ Có thể kéo thả qua lại giữa các column

## 🛠️ Tech Stack

- **Frontend:** ReactJS, TypeScript, Vite
- **UI/Styling:** TailwindCSS
- **State Management:** React State
- **Drag & Drop:** @hello-pangea/dnd
- **Tooling:** ESLint, Prettier

## 💻 Describe

- Mọi logic xử lý nằm chủ yếu ở component "MainContent.tsx" và các hàm sẽ được truyền tuần tự từ cha -> con thông qua props
- Trong TaskModal sẽ có thêm xử lý addSubTask ngay tại bên trong component
- "Thêm" và "Cập nhật" sẽ dùng chung TaskModal thông qua state mode nếu là edit thì sẽ render thêm fill form
- Việc mở TaskModal khi cập nhật sử dụng hàm handleOpenEditTask và xuống từng component con vì form này mở khi bấm vào TaskCard

## 📑 Documents

- **https://www.reddit.com/r/react/comments/1oifd5o/calling_setstate_synchronously_within_an_effect/**
  -- Trong lúc làm phần cập nhật Task thì em có sử dụng useEffect để khi mở TaskModal thì đổ lại thông tin của Task nhưng khi em thực hiện phần setState bên trong thì gặp lỗi calling_setstate_synchronously_within_an_effect nên đây là nguồn tham khảo để fix vấn đề này là bỏ hẳn useEffect và clone state task và truyền vào lại task modal xong chỉ cần cho điều kiện nếu là edit thì lấy value của task đổ vào

============Link tham khảo component Drag and Drop của thư viện kéo thả hello-pangea/dnd============

- **https://github.com/hello-pangea/dnd/blob/main/docs/api/droppable.md#children-function**
- **https://github.com/hello-pangea/dnd/blob/main/docs/api/draggable.md#children-function**
  -- Tài liệu hướng dẫn về cách triển khai 2 component quan trọng để có thể tiến hành kéo thả của thư viện bao gồm các method và element cần thiết để hoạt động
- **https://dnd.hellopangea.com/iframe.html?id=examples-board--simple&viewMode=story**
  -- Giao diện tham khảo kéo thả
