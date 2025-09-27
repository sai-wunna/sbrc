const getNode = (sl) => document.querySelector(sl);
const createNode = (tagName, attr = {}) => {
	const node = document.createElement(tagName);

	for (const key in attr) {
		if (attr.hasOwnProperty(key)) {
			node.setAttribute(key, attr[key]);
		}
	}

	return node;
};

const availableProducts = [
	{ name: "ဖရုံဖြူကြီးစေ့ ၁ ဘူး", price: 4300 },
	{ name: "ဖရုံဖြူကြီးစေ့ ၄ ဘူး", price: 17200 },
	{ name: "ဖရုံဖြူကြီးစေ့ ၁ ပြည်", price: 34400 },
	{ name: "ဖရုံဖြူ‌‌သေးစေ့ ၁ ဘူး", price: 3800 },
	{ name: "ဖရုံဖြူသေးစေ့ ၄ ဘူး", price: 11500 },
	{ name: "ဖရုံဖြူသေးစေ့ ၁ ပြည်", price: 22000 },
	{ name: "ဖရုံမဲစေ့ ၁ ဘူး", price: 3500 },
	{ name: "ဖရုံမဲစေ့ ၄ ဘူး", price: 10000 },
	{ name: "ဖရုံမဲစေ့ ၁ ပြည်", price: 18000 },
	{ name: "ဖရုံကြီးဆံစိမ်း ၁ ပိဿာ", price: 45000 },
	{ name: "ဖရုံကြီးဆံလှော် ၁၆၀ ဂရမ်", price: 6000 },
	{ name: "ဖရုံကြီးဆံလှော် ၂၅ ကျပ်သား", price: 14000 },
	{ name: "ဖရုံကြီးဆံလှော် ၅၀ သား", price: 26500 },
	{ name: "ဖရုံကြီးဆံလှော် ၁ ပိဿာ", price: 52000 },
	{ name: "ဖရုံသေးဆံလှော် ၁၆၀ ဂရမ်", price: 8800 },
	{ name: "ဖရုံသေးဆံလှော် ၂၅ ကျပ်သား", price: 22000 },
	{ name: "ဖရုံသေးဆံလှော် ၅၀ သား", price: 41500 },
	{ name: "ဖရုံသေးဆံလှော် ၁ ပိဿာ", price: 80000 },
	{ name: "ဗန်ဒါဆံလှော် ၁၆၀ ဂရမ်", price: 10500 },
	{ name: "ဗန်ဒါဆံလှော် ၂၅ ကျပ်သား", price: 24000 },
];

const purchasedProductList = [];
const minTableRowHeight = 8;

// ===== Setup Initial Info =====
const receiptNo = getNode("#receipt-no");
const receiptNoInput = getNode("#receipt-no-ip");
const receiptDate = getNode("#receipt-date");
const receiptDateInput = getNode("#receipt-date-ip");
const customerName = getNode("#customer-name");
const customerNameInput = getNode("#customer-name-ip");
const customerPhone = getNode("#customer-phone");
const customerPhoneInput = getNode("#customer-phone-ip");
const customerAddress = getNode("#customer-address");
const customerAddressInput = getNode("#customer-address-ip");

const initNo = Math.floor(Math.random() * 90000 + 10000); // Random 5 digit

// Format date as YYYY-MM-DD for input
const initDate = new Date();

receiptNo.textContent = initNo;
receiptDate.textContent = initDate.toLocaleDateString();

receiptNoInput.value = initNo;
receiptDateInput.value = initDate.toISOString().split("T")[0];

// === set up drawer
const drawerOpener = getNode("#drawerOpener");
const drawerCloser = getNode("#drawerCloser");
const drawer = getNode("#drawer");

drawerOpener.addEventListener("click", () => drawer.classList.add("open"));

// receipt renderer
const productList = getNode("#product-list");
const subTotal = getNode("#subtotal");
const grandTotal = getNode("#grand-total");
const discount = getNode("#discount");
const discountInput = getNode("#discount-ip");

const createProductListItem = (item, sl) => {
	// Create a <tr> with <td> cells for name, qty, price, and total
	const tr = createNode("tr");

	const saleLine = createNode("td");
	saleLine.textContent = sl;

	const tdName = createNode("td");
	tdName.textContent = item.name;

	const tdQty = createNode("td");
	tdQty.textContent = item.qty;

	const tdPrice = createNode("td");
	tdPrice.textContent = item.price;

	const tdTotal = createNode("td");
	tdTotal.textContent = item.qty * item.price;

	tr.append(saleLine, tdName, tdQty, tdPrice, tdTotal);
	return tr;
};

const renderProductList = () => {
	const listNode = document.createDocumentFragment();

	let subtotal = 0;

	purchasedProductList.forEach((item, index) => {
		subtotal += item.qty * item.price;
		const itemNode = createProductListItem(item, index + 1); // 1-based SL
		listNode.appendChild(itemNode);
	});

	productList.innerHTML = "";

	// Add the new ones
	if (purchasedProductList.length < minTableRowHeight) {
		for (
			let i = 0;
			i < minTableRowHeight - purchasedProductList.length;
			i++
		) {
			const emptyTr = createNode("tr", { class: "empty-row" });
			// create same number of <td> as your table columns
			for (let j = 0; j < 5; j++) {
				// <-- match your columns count
				emptyTr.appendChild(createNode("td"));
			}
			listNode.appendChild(emptyTr);
		}
	}

	productList.appendChild(listNode);

	return subtotal;
};

// render receipt only when drawer is closed
drawerCloser.addEventListener("click", () => {
	// re-render list
	const subTotalAmt = renderProductList();
	const discountAmt = parseInt(discountInput.value) || 0;
	discount.textContent = discountAmt;
	subTotal.textContent = subTotalAmt;
	grandTotal.textContent = subTotalAmt - discountAmt;

	// ✅ get current values from inputs
	receiptNo.textContent = parseInt(receiptNoInput.value);

	receiptDate.textContent = new Date(
		receiptDateInput.value
	).toLocaleDateString();

	customerName.textContent = customerNameInput.value;
	customerPhone.textContent = customerPhoneInput.value;
	customerAddress.textContent = customerAddressInput.value;

	drawer.classList.remove("open");
});

// render editable product list
const drawerProductList = getNode("#editable-product-list"); // table body inside drawer
// add new product
const addProductBtn = getNode("#add-product-btn");
const productSelect = getNode("#available-products-list");

// render available products
(() => {
	const frag = document.createDocumentFragment();
	availableProducts.forEach((p, i) => {
		const opt = createNode("option", { value: i });
		opt.textContent = p.name;

		frag.appendChild(opt);
	});

	productSelect.appendChild(frag);
})();

addProductBtn.addEventListener("click", () => {
	const newProductId = parseInt(productSelect.value);

	let isExisted = false;
	for (const item of purchasedProductList) {
		if (item.id === newProductId) {
			isExisted = true;
		}
	}

	if (isExisted) {
		alert("Already Added");
		return;
	}

	const newProduct = availableProducts[newProductId];

	purchasedProductList.push({
		id: newProductId,
		...newProduct,
		qty: 1,
		total: newProduct.price,
	});

	renderEditableProductList();
});

const createEditableProductItem = (item, index) => {
	const tr = createNode("tr");

	// Name
	const tdName = createNode("td");
	tdName.textContent = item.name;

	// Qty input
	const tdQty = createNode("td");
	const qtyInput = createNode("input", { min: 1 });
	qtyInput.type = "number";
	qtyInput.min = "1";
	qtyInput.value = item.qty;
	qtyInput.addEventListener("input", () => {
		const newQty = parseInt(qtyInput.value);

		if (!newQty || newQty < 1) {
			qtyInput.value = 1;
			return;
		}

		item.qty = newQty;
		item.total = item.qty * item.price;
		tdTotal.textContent = item.total.toFixed(2);
	});
	tdQty.appendChild(qtyInput);

	// Price input
	const tdPrice = createNode("td");
	tdPrice.textContent = item.price;

	// Total
	const tdTotal = createNode("td");
	tdTotal.textContent = item.total.toFixed(2);

	// Remove button
	const tdRemove = createNode("td");
	const removeBtn = createNode("button", { class: "btn rounded" });
	removeBtn.textContent = "✕";
	removeBtn.addEventListener("click", () => {
		purchasedProductList.splice(index, 1);
		renderEditableProductList();
	});
	tdRemove.appendChild(removeBtn);

	tr.append(tdName, tdQty, tdPrice, tdTotal, tdRemove);
	return tr;
};

function renderEditableProductList() {
	const frag = document.createDocumentFragment();
	purchasedProductList.forEach((item, i) =>
		frag.appendChild(createEditableProductItem(item, i))
	);
	drawerProductList.innerHTML = "";
	drawerProductList.appendChild(frag);
}

// down load receipt
const receipt = getNode(".receipt-container"); // your receipt wrapper
const saveBtn = getNode("#saveReceipt");

saveBtn.addEventListener("click", () => {
	if (purchasedProductList.length < 1) {
		alert("No receipt data to save");
		return;
	}

	receipt.style.width = "600px";

	html2canvas(receipt, {
		scale: 3, // Increase for higher resolution (default = 1)
		width: 650,
		useCORS: true, // If images/fonts are loaded from external sources
	}).then((canvas) => {
		// Convert to image
		const image = canvas.toDataURL("image/png"); // or "image/jpeg"

		// Create a temporary link and download
		const link = document.createElement("a");
		link.href = image;
		link.download = `receipt-${Date.now()}.png`;
		link.click();
	});

	receipt.style.width = "auto";
});
