# Project Flow - Social Media App (Assignment 1)

## 1. App Entry
- `App.js`: Khởi tạo `NavigationContainer` và bao bọc toàn bộ ứng dụng trong `MainNavigator`.

## 2. Main Navigation (Tabs)
Ứng dụng sử dụng `BottomTabNavigator` với 3 tab chính:
- **Home**: Chứa `HomeStack` (Màn hình Feed chính).
- **Search**: (Placeholder) Cho phép tìm kiếm người dùng hoặc bài đăng.
- **Me**: Hiển thị thông tin cá nhân của người dùng hiện tại (`ProfileScreen`).

## 3. Social Feed Flow (Stack)
- **Feed (HomeScreen)**: 
    - Hiển thị danh sách các bài đăng từ `posts` sử dụng `FlatList`.
    - Mỗi bài đăng được hiển thị thông qua `PostItem`, bao gồm: Avatar, Tên người dùng, Ảnh bài đăng, Chú thích và các nút tương tác (Like, Comment, Share).
- **Tương tác**:
    - Nhấn vào **Avatar** của người dùng trong bài đăng: Điều hướng sang màn hình `Profile`.
- **Profile (ProfileScreen)**: 
    - Hiển thị thông tin chi tiết của người dùng (`userData` được truyền qua params).
    - Bao gồm: Ảnh đại diện lớn, Bio, Số lượng Follower/Following, và các bài đăng của người dùng đó.

## 4. Components Interaction
- `PostItem`: Thành phần chính hiển thị một bài đăng trên Feed, kết hợp dữ liệu từ `mockData.js`.
- `Avatar`: Thành phần hiển thị ảnh đại diện hình tròn, được sử dụng trong cả Feed và Profile.
- `ActionButtons`: Thành phần chức năng cho phép người dùng tương tác với bài đăng (Like, Comment, Share).
