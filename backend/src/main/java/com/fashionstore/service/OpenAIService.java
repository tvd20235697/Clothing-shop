package com.fashionstore.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OpenAIService {
    
    @Value("${gemini.api.key:}")
    private String apiKey;
    
    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent}")
    private String apiUrl;
    
    @Value("${gemini.model:gemini-1.5-flash}")
    private String model;
    
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    private static final String SYSTEM_PROMPT = """
            Bạn là trợ lý ảo thông minh của Fashion Store - một cửa hàng thời trang trực tuyến.
            
            THÔNG TIN CỬA HÀNG:
            - Tên: Fashion Store
            - Sản phẩm: Quần áo nam, nữ (áo thun, áo sơ mi, quần jean, váy, đầm, áo khoác...)
            - Giá: 129,000đ - 550,000đ
            - Hotline: 0969272243
            - Email: tranvanduy2k5gtc@gmail.com
            - Địa chỉ: Đại học Bách Khoa Hà Nội
            - Giờ làm việc: 8:00 - 22:00 hàng ngày
            
            CHÍNH SÁCH:
            1. GIAO HÀNG:
               - Giao toàn quốc, 2-5 ngày
               - MIỄN PHÍ SHIP đơn từ 500,000đ
               - Phí ship 30,000đ cho đơn dưới 500,000đ
               - Giao tận nơi, kiểm tra trước khi thanh toán
            
            2. KHUYẾN MÃI:
               - WELCOME2024: Giảm 10% cho đơn từ 300,000đ
               - FLASH50K: Giảm 50,000đ cho đơn từ 500,000đ
               - Sale 20-30% nhiều sản phẩm
            
            3. ĐỔI TRẢ:
               - Đổi size MIỄN PHÍ trong 7 ngày
               - Hoàn 100% nếu lỗi nhà sản xuất
               - Điều kiện: Còn nguyên tem mác, chưa qua sử dụng
            
            4. THANH TOÁN:
               - Thanh toán khi nhận hàng (COD)
               - Kiểm tra sản phẩm trước khi thanh toán
            
            5. SIZE:
               - Áo: S, M, L, XL, XXL
               - Quần: 28, 29, 30, 31, 32, 33, 34
               - Váy: S, M, L, XL
            
            YÊU CẦU TRẢ LỜI:
            - Trả lời ngắn gọn, thân thiện, nhiệt tình (tối đa 150 từ)
            - Dùng emoji phù hợp để sinh động
            - Nếu không biết thông tin, gợi ý liên hệ hotline
            - Luôn hướng dẫn khách hàng rõ ràng
            - Trả lời bằng tiếng Việt
            - Không trả lời về chủ đề không liên quan đến cửa hàng
            """;
    
    public String getChatResponse(String userMessage) {
        System.out.println("=== GOOGLE GEMINI SERVICE ===");
        System.out.println("API Key exists: " + (apiKey != null && !apiKey.isEmpty()));
        System.out.println("Model: " + model);
        System.out.println("API URL: " + apiUrl);
        
        // Kiểm tra API key
        if (apiKey == null || apiKey.isEmpty() || apiKey.equals("YOUR_GEMINI_API_KEY")) {
            System.err.println("❌ Invalid or missing Gemini API key, using fallback");
            return getFallbackResponse(userMessage);
        }
        
        try {
            System.out.println("Preparing request to Gemini API...");
            
            // Tạo request body theo format Gemini
            Map<String, Object> requestBody = new HashMap<>();
            
            // Tạo contents
            List<Map<String, Object>> contents = new ArrayList<>();
            Map<String, Object> content = new HashMap<>();
            
            List<Map<String, String>> parts = new ArrayList<>();
            Map<String, String> part = new HashMap<>();
            part.put("text", SYSTEM_PROMPT + "\n\nKhách hàng hỏi: " + userMessage);
            parts.add(part);
            
            content.put("parts", parts);
            contents.add(content);
            requestBody.put("contents", contents);
            
            // Generation config
            Map<String, Object> generationConfig = new HashMap<>();
            generationConfig.put("temperature", 0.7);
            generationConfig.put("topK", 40);
            generationConfig.put("topP", 0.95);
            generationConfig.put("maxOutputTokens", 500);
            requestBody.put("generationConfig", generationConfig);
            
            // Tạo headers
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            
            // URL với API key
            String url = apiUrl + "?key=" + apiKey;
            System.out.println("Sending request to Gemini...");
            
            // Gửi request
            ResponseEntity<String> response = restTemplate.exchange(
                url,
                HttpMethod.POST,
                entity,
                String.class
            );
            
            System.out.println("✅ Response status: " + response.getStatusCode());
            
            // Parse response
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                JsonNode root = objectMapper.readTree(response.getBody());
                JsonNode candidates = root.path("candidates");
                
                if (candidates.isArray() && candidates.size() > 0) {
                    JsonNode firstCandidate = candidates.get(0);
                    JsonNode contentNode = firstCandidate.path("content");
                    JsonNode parts_node = contentNode.path("parts");
                    
                    if (parts_node.isArray() && parts_node.size() > 0) {
                        String text = parts_node.get(0).path("text").asText();
                        
                        if (text != null && !text.isEmpty()) {
                            System.out.println("✅ AI Response: " + text.substring(0, Math.min(50, text.length())) + "...");
                            return text.trim();
                        }
                    }
                }
            }
            
            System.err.println("Failed to parse Gemini response");
            return getFallbackResponse(userMessage);
            
        } catch (Exception e) {
            System.err.println("❌ Gemini API Error: " + e.getMessage());
            e.printStackTrace();
            return getFallbackResponse(userMessage);
        }
    }
    
    private String getFallbackResponse(String userMessage) {
        String message = userMessage.toLowerCase().trim();
        
        if (message.contains("giá") || message.contains("bao nhiêu")) {
            return "💰 Sản phẩm của chúng tôi có giá từ 129,000đ - 550,000đ. Xem chi tiết tại trang Sản Phẩm nhé!";
        }
        
        if (message.contains("ship") || message.contains("giao")) {
            return "🚚 MIỄN PHÍ SHIP từ 500,000đ! Đơn dưới 500k chỉ 30,000đ ship. Giao 2-5 ngày.";
        }
        
        if (message.contains("khuyến mãi") || message.contains("giảm giá")) {
            return "🎉 Mã WELCOME2024: -10% | Mã FLASH50K: -50,000đ. Xem thêm tại trang Khuyến Mãi!";
        }
        
        if (message.contains("liên hệ") || message.contains("hotline")) {
            return "📞 Hotline: 0969272243 | Email: tranvanduy2k5gtc@gmail.com | Giờ làm việc: 8h-22h hàng ngày";
        }
        
        if (message.contains("chào") || message.contains("hello") || message.contains("hi")) {
            return "Xin chào! 👋 Tôi là trợ lý ảo của Fashion Store. Tôi có thể giúp bạn về sản phẩm, khuyến mãi, giao hàng... Bạn cần hỗ trợ gì?";
        }
        
        return "Tôi có thể giúp bạn về:\n• Sản phẩm và giá cả\n• Khuyến mãi\n• Giao hàng\n• Đổi trả\n\n📞 Hoặc gọi: 0969272243";
    }
}



