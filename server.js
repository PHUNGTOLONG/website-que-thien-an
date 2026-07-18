const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Kích hoạt nén Gzip để tối ưu tốc độ tải trang
app.use(compression());

// Bảo mật ứng dụng với Helmet và cấu hình CSP cho Google Fonts
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https://*"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
      },
    },
  })
);

// Kích hoạt CORS
app.use(cors());

// Xử lý dữ liệu JSON và URL encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Phục vụ các tài nguyên tĩnh trong thư mục 'public'
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoint nhận thông tin đặt hàng / liên hệ và lưu vào tệp contacts.json
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message, quantity } = req.body;
  
  if (!name || !email || !phone) {
    return res.status(400).json({ 
      success: false, 
      message: 'Vui lòng cung cấp đầy đủ thông tin: họ tên, email và số điện thoại.' 
    });
  }
  
  // Ghi nhận thông tin vào console log của server
  console.log('=== Yêu cầu đặt hàng/Liên hệ mới ===');
  console.log(`Họ tên: ${name}`);
  console.log(`Email: ${email}`);
  console.log(`Số ĐT: ${phone}`);
  console.log(`Số lượng quan tâm: ${quantity || 'Chỉ liên hệ thông thường'}`);
  console.log(`Lời nhắn: ${message || 'Không có'}`);
  console.log('====================================');

  // Lưu trữ dữ liệu vào file contacts.json
  const contactPath = path.join(__dirname, 'contacts.json');
  let contacts = [];

  if (fs.existsSync(contactPath)) {
    try {
      const fileData = fs.readFileSync(contactPath, 'utf8');
      contacts = JSON.parse(fileData);
    } catch (err) {
      console.error('Lỗi khi đọc file contacts.json:', err);
    }
  }

  const newContact = {
    id: Date.now(),
    name,
    email,
    phone,
    quantity: quantity || 'Chỉ liên hệ tư vấn',
    message: message || '',
    createdAt: new Date().toISOString()
  };

  contacts.push(newContact);

  try {
    fs.writeFileSync(contactPath, JSON.stringify(contacts, null, 2), 'utf8');
  } catch (err) {
    console.error('Lỗi khi ghi file contacts.json:', err);
  }
  
  return res.status(200).json({
    success: true,
    message: `Cảm ơn ${name}! Chúng tôi đã nhận được thông tin đăng ký của bạn và sẽ phản hồi trong thời gian sớm nhất.`
  });
});

// API Endpoint lấy danh sách thông tin liên hệ của khách hàng
app.get('/api/contacts', (req, res) => {
  const contactPath = path.join(__dirname, 'contacts.json');
  
  if (fs.existsSync(contactPath)) {
    try {
      const fileData = fs.readFileSync(contactPath, 'utf8');
      return res.status(200).json(JSON.parse(fileData));
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Lỗi khi đọc tệp dữ liệu contacts.json.' });
    }
  }
  
  return res.status(200).json([]);
});

// Chuyển hướng các request còn lại về trang index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[HTX Quế Thiên An] Server đang chạy tại cổng http://localhost:${PORT}`);
});
