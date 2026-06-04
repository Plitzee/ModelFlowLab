Thiết kế một MVP website dashboard cho hệ thống Time Series Forecasting tài chính. Website cho phép người dùng đăng nhập, đăng ký, phân quyền, crawl dữ liệu từ Yahoo Finance, chọn dataset, chọn model forecast, chạy training/inference, xem kết quả dự báo và quản lý lịch tự động crawl dữ liệu mỗi ngày lúc 7h sáng.

Tên sản phẩm: FinTS Forecast Platform

Phong cách thiết kế:
- Modern SaaS dashboard
- Clean, professional, data-driven
- Giao diện phù hợp cho fintech / AI analytics
- Màu chủ đạo: navy blue, white, light gray
- Accent color: cyan hoặc emerald green
- Font: Inter hoặc tương tự
- Layout desktop-first, responsive cho tablet
- Card-based layout, sidebar navigation, top bar
- Biểu đồ lớn, bảng dữ liệu rõ ràng, form dễ dùng

Cần tạo các màn hình chính sau:

1. Login Page
- Logo: FinTS Forecast
- Form đăng nhập gồm email, password
- Button “Login”
- Link “Create an account”
- Option “Remember me”
- Text phụ: “AI-powered financial time series forecasting platform”
- Bố cục chia 2 cột: bên trái là form, bên phải là illustration/chart tài chính

2. Register Page
- Form gồm full name, email, password, confirm password
- Button “Register”
- Link quay lại Login
- Sau khi đăng ký, user mặc định là role Viewer hoặc Analyst

3. Main Dashboard
Layout:
- Sidebar bên trái gồm:
  - Dashboard
  - Market Data
  - Datasets
  - Forecast
  - Models
  - Jobs
  - Schedules
  - Admin
  - Settings
- Top bar gồm search, notification icon, user avatar, role badge

Dashboard content:
- KPI cards:
  - Total Symbols
  - Active Datasets
  - Forecast Jobs
  - Successful Crawls Today
- Chart lớn: “AAPL Actual vs Forecast”
- Card “Latest Forecast Results”
- Card “Recent Crawl Jobs”
- Card “System Health”
- Hiển thị status badge: success, running, failed, pending

4. Market Data Page
Mục tiêu: quản lý ticker và dữ liệu crawl từ Yahoo Finance.
Components:
- Header: “Market Data”
- Button “Add Symbol”
- Button “Crawl Now”
- Filter dropdown: market, asset type, interval
- Table danh sách symbols:
  - Ticker
  - Name
  - Market
  - Asset Type
  - Interval
  - Last Crawled At
  - Status
  - Actions
- Chart preview dữ liệu giá:
  - Candlestick hoặc line chart
  - Columns: open, high, low, close, volume
- Modal “Add Symbol” gồm:
  - Ticker
  - Market
  - Asset Type
  - Interval
  - Source: Yahoo Finance

5. Datasets Page
Mục tiêu: tạo dataset từ dữ liệu đã crawl.
Components:
- Header: “Datasets”
- Button “Create Dataset”
- Table datasets:
  - Dataset Name
  - Ticker
  - Interval
  - Date Range
  - Target Column
  - Feature Columns
  - Created By
  - Created At
  - Actions
- Modal “Create Dataset”:
  - Dataset name
  - Select ticker dropdown
  - Select interval dropdown
  - Start date
  - End date
  - Target column dropdown: close, open, high, low, volume
  - Feature columns multi-select
  - Preprocessing options:
    - Fill missing values
    - Scaling method
    - Technical indicators: MA7, MA30, RSI, MACD

6. Forecast Page
Đây là màn hình quan trọng nhất.
Layout gồm 2 cột:
- Cột trái: Forecast Configuration
- Cột phải: Forecast Result

Forecast Configuration card:
- Select Dataset dropdown
- Select Model dropdown
- Select trained artifact dropdown nếu có
- Forecast horizon input
- Date range selector
- Parameter form tự động theo model:
  - window_size
  - epochs
  - batch_size
  - learning_rate
  - confidence_interval
- Button chính: “Run Forecast”
- Button phụ: “Save Configuration”

Forecast Result section:
- Job status card:
  - Pending / Running / Success / Failed
  - Progress bar
  - Started at
  - Finished at
  - Runtime
- Large chart:
  - Historical actual price
  - Forecast line
  - Confidence interval band
  - Forecast start marker
- Metrics cards:
  - MAE
  - RMSE
  - MAPE
  - Direction Accuracy
- Forecast table:
  - Date
  - yhat
  - yhat_lower
  - yhat_upper
- Buttons:
  - Export CSV
  - Save Result
  - Compare Models

7. Models Page
Mục tiêu: quản lý các model Time Series Forecasting.
Components:
- Header: “Models”
- Button “Add Model”
- Table models:
  - Model Name
  - Model Key
  - Type
  - Version
  - Default Params
  - Active Status
  - Actions
- Model cards cho:
  - ARIMA
  - Prophet
  - LSTM
  - GRU
  - Transformer
  - N-BEATS
  - TFT
- Modal “Add/Edit Model”:
  - Model name
  - Model key
  - Model type
  - Version
  - Description
  - Params schema JSON editor
  - Default params JSON editor
  - Active toggle

8. Jobs Page
Mục tiêu: theo dõi crawl jobs, train jobs, forecast jobs.
Components:
- Tabs:
  - Crawl Jobs
  - Train Jobs
  - Forecast Jobs
- Table jobs:
  - Job ID
  - Job Type
  - Ticker / Dataset
  - Model
  - Status
  - Created By
  - Started At
  - Finished At
  - Runtime
  - Error Message
  - Actions
- Status badges:
  - pending: gray
  - running: blue
  - success: green
  - failed: red
  - cancelled: orange
- Job detail drawer:
  - Params
  - Logs
  - Error message
  - Output artifact path
  - Retry button

9. Schedules Page
Mục tiêu: cấu hình tự động crawl dữ liệu lúc 7h sáng mỗi ngày.
Components:
- Header: “Schedules”
- Button “Create Schedule”
- Card “Daily Yahoo Finance Crawl”
  - Cron: 0 7 * * *
  - Timezone: Asia/Ho_Chi_Minh
  - Symbols: AAPL, MSFT, GOOGL
  - Interval: 1d
  - Status: Active
- Table schedules:
  - Name
  - Job Type
  - Cron Expression
  - Timezone
  - Last Run
  - Next Run
  - Active
  - Actions
- Modal “Create Schedule”:
  - Schedule name
  - Job type dropdown: crawl_market_data, run_forecast
  - Cron expression
  - Timezone
  - Select symbols
  - Select interval
  - Active toggle

10. Admin Page
Chỉ dành cho admin.
Components:
- User management table:
  - Full Name
  - Email
  - Role
  - Status
  - Created At
  - Actions
- Role editor:
  - Admin
  - Analyst
  - Viewer
- Buttons:
  - Change Role
  - Disable User
  - Reset Password
- Audit logs card:
  - User action
  - Resource type
  - Timestamp
  - Metadata

11. Settings Page
Components:
- Profile settings
- Change password
- API settings
- Notification settings
- Theme settings
- Storage settings:
  - MongoDB connection status
  - Redis connection status
  - Model artifact storage path

Design requirements:
- Use reusable components:
  - Sidebar
  - Topbar
  - KPI Card
  - Data Table
  - Status Badge
  - Chart Card
  - Form Card
  - Modal
  - Drawer
  - Dropdown
  - Date Range Picker
  - Progress Bar
- Use realistic sample data:
  - Tickers: AAPL, MSFT, GOOGL, TSLA, BTC-USD
  - Models: ARIMA, Prophet, LSTM, Transformer
  - Status: running, success, failed, pending
- Add empty states:
  - No datasets yet
  - No forecast result yet
  - No jobs found
- Add loading states:
  - Running forecast
  - Crawling data
  - Loading chart
- Add error states:
  - Failed to crawl Yahoo Finance
  - Not enough data points for selected model
  - Model training failed

Important UX flow:
1. User logs in
2. User adds ticker in Market Data
3. User crawls data from Yahoo Finance
4. User creates dataset
5. User selects dataset and model in Forecast Page
6. User runs forecast
7. System shows job running
8. System displays actual vs forecast chart
9. User exports result or compares models

Create the MVP as a complete clickable prototype with all main screens connected through sidebar navigation.