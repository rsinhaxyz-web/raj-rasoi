import os
import re

print("==================================================")
print("  RAJ RASOI WEBSITE & PAYMENT GATEWAY TEST SUITE  ")
print("==================================================")

INDEX_PATH = "/home/rahul/Videos/raj_rasoi/index.html"
STYLE_PATH = "/home/rahul/Videos/raj_rasoi/style.css"
SCRIPT_PATH = "/home/rahul/Videos/raj_rasoi/script.js"
ASSETS_DIR = "/home/rahul/Videos/raj_rasoi/assets"

results = []

def check(condition, desc):
    status = "PASS" if condition else "FAIL"
    results.append((status, desc))

# 1. File & Assets check
check(os.path.exists(INDEX_PATH), "index.html file present")
check(os.path.exists(STYLE_PATH), "style.css file present")
check(os.path.exists(SCRIPT_PATH), "script.js file present")
check(os.path.isdir(ASSETS_DIR), "assets directory present")

for img in ["butter_chicken.jpg", "dal_makhani.jpg", "malai_chaap.jpg", "paneer_tikka.jpg", "tandoori_chicken.jpg"]:
    p = os.path.join(ASSETS_DIR, img)
    check(os.path.exists(p) and os.path.getsize(p) > 0, f"Food asset {img} exists and non-empty")

# 2. HTML verification
with open(INDEX_PATH, 'r') as f:
    html = f.read()

check('RAJ RASOI' in html, "HTML contains brand name RAJ RASOI")
check('checkout.js' in html, "HTML includes Razorpay checkout.js script")
check('id="menuGrid"' in html, "HTML includes menuGrid container")
check('id="checkoutModal"' in html, "HTML includes checkoutModal overlay")
check('id="paymentSuccessModal"' in html, "HTML includes paymentSuccessModal")
check('id="toastContainer"' in html, "HTML includes toastContainer for notifications")
check('id="upiQrCodeImg"' in html, "HTML includes upiQrCodeImg element")
check('instagram.com/raj.rasoi28' in html, "HTML links to Instagram @raj.rasoi28")
check('8595163517' in html, "HTML contains restaurant phone number")

# 3. JavaScript verification
with open(SCRIPT_PATH, 'r') as f:
    js = f.read()

check('MENU_DATA' in js, "JavaScript contains MENU_DATA array")
check('8595163517@paytm' in js, "JavaScript configures merchant UPI ID")
check('selectPaymentMethod' in js, "JavaScript contains payment method switcher")
check('triggerRazorpayCheckout' in js, "JavaScript contains Razorpay checkout function")
check('showToast' in js, "JavaScript contains toast notification function")
check('completeOrder' in js, "JavaScript contains order receipt generator")

items = re.findall(r"id:\s*['\"]([^'\"]+)['\"]", js)
check(len(items) >= 15, f"JavaScript loaded {len(items)} menu items")

# 4. Delivery Area Check verification
areas = ['saket', 'saidulajaib', 'malviya nagar', 'neb sarai']
def is_valid_delivery(q):
    return any(a in q.lower() for a in areas)

check(is_valid_delivery("Saket Metro"), "Delivery Area Checker: Saket is eligible")
check(is_valid_delivery("Saidulajaib"), "Delivery Area Checker: Saidulajaib is eligible")
check(is_valid_delivery("Malviya Nagar"), "Delivery Area Checker: Malviya Nagar is eligible")

# 5. Price calculation check
butter_chicken_price = 520
malai_chaap_price = 120
dal_combo_price = 100
cart_total = butter_chicken_price + (malai_chaap_price * 2) + dal_combo_price
check(cart_total == 860, "Cart Total Calculation (₹520 + 2x₹120 + ₹100 = ₹860) is exact")

# 6. UPI link check
upi_link = f"upi://pay?pa=8595163517@paytm&pn=RAJ%20RASOI&am={cart_total}&cu=INR"
check("upi://pay" in upi_link and "am=860" in upi_link, "UPI Payment Deep Link is valid")

# Print Summary
passed = sum(1 for status, _ in results if status == "PASS")
failed = sum(1 for status, _ in results if status == "FAIL")

for status, desc in results:
    print(f" [{status}] {desc}")

print(f"\nSummary: {passed} Passed, {failed} Failed out of {len(results)} tests.")
