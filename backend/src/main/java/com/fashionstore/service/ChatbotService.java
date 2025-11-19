package com.fashionstore.service;

import com.fashionstore.entity.Product;
import com.fashionstore.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class ChatbotService {
    
    private final ProductRepository productRepository;
    private final OpenAIService openAIService;
    
    @Value("${chatbot.use.ai:true}")
    private boolean useAI;
    
    public String getResponse(String userMessage) {
        if (userMessage == null || userMessage.trim().isEmpty()) {
            return "Tôi chưa hiểu câu hỏi của bạn. Bạn có thể hỏi về sản phẩm, giá cả, khuyến mãi, giao hàng...";
        }
        
        System.out.println("=== CHATBOT DEBUG ===");
        System.out.println("useAI setting: " + useAI);
        System.out.println("User message: " + userMessage);
        
        // Nếu bật AI, sử dụng Google Gemini
        if (useAI) {
            try {
                System.out.println("Calling Google Gemini...");
                String aiResponse = openAIService.getChatResponse(userMessage);
                System.out.println("✅ AI Response received: " + aiResponse.substring(0, Math.min(50, aiResponse.length())) + "...");
                return aiResponse;
            } catch (Exception e) {
                System.err.println("❌ AI service error, falling back to rule-based: " + e.getMessage());
                e.printStackTrace();
                // Fall back to rule-based if AI fails
            }
        } else {
            System.out.println("AI is disabled, using rule-based");
        }
        
        // Rule-based fallback
        System.out.println("Using rule-based response");
        String message = userMessage.toLowerCase().trim();
        
        // Giá cả
        if (message.contains("giá") || message.contains("bao nhiêu") || message.contains("giá tiền")) {
            return "Sản phẩm của chúng tôi có giá từ 129,000đ đến 550,000đ. " +
                   "Bạn có thể xem chi tiết tại trang Sản Phẩm. " +
                   "Có sản phẩm nào bạn quan tâm không?";
        }
        
        // Giao hàng
        if (message.contains("ship") || message.contains("giao hàng") || 
            message.contains("vận chuyển") || message.contains("phí ship")) {
            return "🚚 Chính sách giao hàng:\n" +
                   "• Giao hàng toàn quốc\n" +
                   "• MIỄN PHÍ SHIP cho đơn từ 500,000đ\n" +
                   "• Phí ship: 30,000đ cho đơn dưới 500,000đ\n" +
                   "• Thời gian: 2-5 ngày làm việc\n" +
                   "• Giao hàng tận nơi, kiểm tra trước khi thanh toán";
        }
        
        // Khuyến mãi
        if (message.contains("khuyến mãi") || message.contains("giảm giá") || 
            message.contains("sale") || message.contains("mã") || message.contains("voucher")) {
            return "🎉 Khuyến mãi HOT:\n" +
                   "• Mã WELCOME2024: Giảm 10% cho đơn từ 300,000đ\n" +
                   "• Mã FLASH50K: Giảm 50,000đ cho đơn từ 500,000đ\n" +
                   "• Nhiều sản phẩm đang SALE 20-30%\n" +
                   "➡️ Xem thêm tại trang Khuyến Mãi!";
        }
        
        // Size
        if (message.contains("size") || message.contains("cỡ") || message.contains("kích thước")) {
            return "📏 Về size sản phẩm:\n" +
                   "• Áo: S, M, L, XL, XXL\n" +
                   "• Quần: Size 28, 29, 30, 31, 32, 33, 34\n" +
                   "• Váy: S, M, L, XL\n" +
                   "Bạn có thể chọn size khi xem chi tiết sản phẩm nhé!";
        }
        
        // Đổi trả
        if (message.contains("đổi") || message.contains("trả") || message.contains("hoàn")) {
            return "🔄 Chính sách đổi trả:\n" +
                   "• Đổi size MIỄN PHÍ trong 7 ngày\n" +
                   "• Hoàn trả 100% nếu lỗi nhà sản xuất\n" +
                   "• Điều kiện: Còn nguyên tem mác, chưa qua sử dụng\n" +
                   "📞 Liên hệ: 0969272243 để được hỗ trợ";
        }
        
        // Thanh toán
        if (message.contains("thanh toán") || message.contains("payment") || 
            message.contains("trả tiền") || message.contains("cod")) {
            return "💳 Phương thức thanh toán:\n" +
                   "• Thanh toán khi nhận hàng (COD)\n" +
                   "• Bạn kiểm tra sản phẩm trước khi thanh toán\n" +
                   "• An toàn, tiện lợi\n" +
                   "• Nhận hàng mới trả tiền!";
        }
        
        // Liên hệ
        if (message.contains("liên hệ") || message.contains("hotline") || 
            message.contains("sdt") || message.contains("số điện thoại") || 
            message.contains("điện thoại") || message.contains("zalo")) {
            return "📞 Thông tin liên hệ:\n" +
                   "• Hotline: 0969272243\n" +
                   "• Zalo: 0969272243\n" +
                   "• Email: tranvanduy2k5gtc@gmail.com\n" +
                   "• Địa chỉ: Đại học Bách Khoa Hà Nội\n" +
                   "• Giờ làm việc: 8:00 - 22:00 hàng ngày";
        }
        
        // Tài khoản
        if (message.contains("đăng ký") || message.contains("tài khoản") || message.contains("register")) {
            return "👤 Đăng ký tài khoản MIỄN PHÍ để:\n" +
                   "• Theo dõi đơn hàng dễ dàng\n" +
                   "• Nhận mã giảm giá độc quyền\n" +
                   "• Tích điểm đổi quà\n" +
                   "• Lưu thông tin giao hàng\n" +
                   "➡️ Click vào nút Đăng Ký ở góc trên!";
        }
        
        // Sản phẩm
        if (message.contains("sản phẩm") || message.contains("quần áo") || 
            message.contains("áo") || message.contains("quần") || message.contains("váy")) {
            List<Product> products = productRepository.findAll();
            Set<String> categories = new HashSet<>();
            for (Product p : products) {
                categories.add(p.getCategory());
            }
            return "👕 Danh mục sản phẩm:\n" +
                   String.join("\n", categories.stream()
                           .map(c -> "• " + c)
                           .toArray(String[]::new)) +
                   "\n\nTất cả đều là hàng chất lượng cao, giá cả phải chăng!";
        }
        
        // Cảm ơn
        if (message.contains("cảm ơn") || message.contains("thank") || message.contains("thanks")) {
            return "Rất vui được hỗ trợ bạn! 😊\nChúc bạn mua sắm vui vẻ!\nNếu cần hỗ trợ thêm, đừng ngại hỏi nhé!";
        }
        
        // Chào
        if (message.contains("chào") || message.contains("hello") || 
            message.contains("hi") || message.contains("hey")) {
            return "Xin chào! 👋\nTôi là trợ lý ảo của Fashion Store.\n\n" +
                   "Tôi có thể giúp bạn:\n" +
                   "• Tìm hiểu về sản phẩm\n" +
                   "• Thông tin khuyến mãi\n" +
                   "• Chính sách giao hàng\n" +
                   "• Hướng dẫn đặt hàng\n" +
                   "• Và nhiều thông tin khác!\n\n" +
                   "Bạn cần hỗ trợ gì?";
        }
        
        // Đặt hàng
        if (message.contains("đặt hàng") || message.contains("mua") || message.contains("order")) {
            return "🛒 Cách đặt hàng:\n" +
                   "1. Chọn sản phẩm yêu thích\n" +
                   "2. Chọn size và số lượng\n" +
                   "3. Thêm vào giỏ hàng\n" +
                   "4. Điền thông tin giao hàng\n" +
                   "5. Xác nhận đơn hàng\n\n" +
                   "Đăng ký tài khoản để theo dõi đơn hàng dễ dàng nhé!";
        }
        
        // Default response
        return "Tôi chưa hiểu rõ câu hỏi của bạn. 😅\n\n" +
               "Bạn có thể hỏi về:\n" +
               "• Giá sản phẩm và danh mục\n" +
               "• Khuyến mãi, mã giảm giá\n" +
               "• Giao hàng và phí ship\n" +
               "• Size sản phẩm\n" +
               "• Đổi trả hàng\n" +
               "• Cách đặt hàng\n" +
               "• Thông tin liên hệ\n\n" +
               "📞 Hoặc gọi hotline: 0969272243 để được hỗ trợ trực tiếp!";
    }
    
    public Map<String, Object> getQuickSuggestions() {
        List<String> suggestions = Arrays.asList(
            "Có khuyến mãi gì không?",
            "Chính sách giao hàng?",
            "Làm sao để đổi trả?",
            "Liên hệ hotline",
            "Có những sản phẩm gì?",
            "Cách đặt hàng?"
        );
        
        return Map.of(
            "suggestions", suggestions,
            "greeting", "Xin chào! Tôi có thể giúp gì cho bạn?"
        );
    }
}

