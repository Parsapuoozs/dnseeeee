// مدیریت پیام خوش‌آمدگویی
function showWelcomeMessage() {
    // بررسی کنید که آیا کاربر قبلاً این پیام را دیده است یا نه
    if (!localStorage.getItem('welcomeSeen')) {
        document.getElementById('welcomeText').textContent = welcomeMessage;
        document.getElementById('welcomeMessage').style.display = 'flex';
    }
}

function closeWelcome() {
    document.getElementById('welcomeMessage').style.display = 'none';
    // ذخیره اینکه کاربر پیام را دیده است
    localStorage.setItem('welcomeSeen', 'true');
}

// تولید لیست DNS برگزیده ماه
function renderFeaturedDNS() {
    const featuredList = document.getElementById('featured-dns-list');
    featuredList.innerHTML = '';
    
    // انتخاب 4 DNS اول به عنوان برگزیده ماه
    const featuredServers = dnsServers.slice(0, 4);
    
    featuredServers.forEach(server => {
        const featuredCard = document.createElement('div');
        featuredCard.className = 'featured-dns-card';
        featuredCard.innerHTML = `
            <div class="featured-dns-address">${server.primary}</div>
            ${server.secondary ? `<div class="featured-dns-secondary">${server.secondary}</div>` : ''}
            <div class="featured-dns-tags">
                ${server.tags.map(tag => `<span class="featured-dns-tag">#${tag}</span>`).join('')}
            </div>
            <div class="featured-dns-stats">
                <div class="featured-compatibility">
                    سازگاری: ${server.compatibility}%
                </div>
                <button class="featured-stats-btn" onclick="showStats(${server.id}, '${server.primary}')">
                    مشاهده آمار
                </button>
            </div>
        `;
        featuredList.appendChild(featuredCard);
    });
}

// تولید لیست DNS برگزیده کاربران
function renderUserFeaturedDNS() {
    const userFeaturedList = document.getElementById('user-featured-dns-list');
    userFeaturedList.innerHTML = '';
    
    if (userFeaturedDNS.length === 0) {
        userFeaturedList.innerHTML = `
            <div class="no-user-dns">
                <i class="fas fa-plus-circle"></i>
                <p>هنوز DNSی اضافه نکرده‌اید</p>
            </div>
        `;
        return;
    }
    
    userFeaturedDNS.forEach((server, index) => {
        const featuredCard = document.createElement('div');
        featuredCard.className = 'user-featured-dns-card';
        featuredCard.innerHTML = `
            <div class="featured-dns-address">${server.primary}</div>
            ${server.secondary ? `<div class="featured-dns-secondary">${server.secondary}</div>` : ''}
            <div class="featured-dns-tags">
                ${server.tags.map(tag => `<span class="featured-dns-tag">#${tag}</span>`).join('')}
            </div>
            <div class="featured-dns-stats">
                <div class="featured-compatibility">
                    سازگاری: ${server.compatibility}%
                </div>
                <button class="featured-stats-btn" onclick="showUserDNSStats(${index}, '${server.primary}')">
                    مشاهده آمار
                </button>
            </div>
            <button class="remove-dns-btn" onclick="removeUserDNS(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        userFeaturedList.appendChild(featuredCard);
    });
}

// تولید لیست DNS
function renderDNSList(servers) {
    const dnsList = document.getElementById('dns-list');
    dnsList.innerHTML = '';
    
    if (servers.length === 0) {
        dnsList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>هیچ نتیجه‌ای یافت نشد</h3>
                <p>لطفا فیلترهای جستجو را تغییر دهید</p>
            </div>
        `;
        return;
    }
    
    servers.forEach(server => {
        const dnsCard = document.createElement('div');
        dnsCard.className = 'dns-card';
        dnsCard.innerHTML = `
            <div class="dns-address">${server.primary}</div>
            ${server.secondary ? `<div class="dns-secondary">${server.secondary}</div>` : ''}
            <div class="dns-tags">
                ${server.tags.map(tag => `<span class="dns-tag">#${tag}</span>`).join('')}
            </div>
            <div class="dns-stats">
                <div class="compatibility">
                    سازگاری: ${server.compatibility}%
                </div>
                <button class="stats-btn" onclick="showStats(${server.id}, '${server.primary}')">
                    مشاهده آمار
                </button>
                <button class="add-to-featured-btn" onclick="addToUserFeatured(${server.id})">
                    <i class="fas fa-star"></i>
                </button>
            </div>
        `;
        dnsList.appendChild(dnsCard);
    });
}

// تولید نظرات کاربران
function renderUserReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    reviewsContainer.innerHTML = '';
    
    userReviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-card';
        
        // تولید ستاره‌های امتیاز
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= review.rating) {
                stars += '<i class="fas fa-star"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        reviewElement.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">
                        ${review.name.charAt(0)}
                    </div>
                    <div class="reviewer-details">
                        <h4>${review.name}</h4>
                        <p>${review.city}</p>
                    </div>
                </div>
                <div class="review-rating">
                    ${stars}
                    <span>${review.date}</span>
                </div>
            </div>
            <div class="review-content">
                <p>${review.comment}</p>
            </div>
        `;
        
        reviewsContainer.appendChild(reviewElement);
    });
}

// مدیریت مودال
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

// باز کردن مودال آمار
function showStats(dnsId, dnsAddress) {
    const stats = dnsStats[dnsId];
    
    document.getElementById('stats-modal-title').textContent = `آمار DNS: ${dnsAddress}`;
    document.getElementById('stats-modal-desc').textContent = `اطلاعات آماری درباره عملکرد ${dnsAddress}`;
    
    // ایجاد نمودار رضایت کاربران
    const satisfactionCtx = document.getElementById('satisfaction-chart').getContext('2d');
    if (window.satisfactionChart) {
        window.satisfactionChart.destroy();
    }
    window.satisfactionChart = new Chart(satisfactionCtx, {
        type: 'bar',
        data: {
            labels: ['بسیار ضعیف', 'ضعیف', 'متوسط', 'خوب', 'عالی'],
            datasets: [{
                label: 'میزان رضایت',
                data: stats.satisfaction,
                backgroundColor: [
                    '#ff7675', '#fdcb6e', '#00cec9', '#74b9ff', '#55efc4'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'درصد کاربران'
                    }
                }
            }
        }
    });
    
    // ایجاد نمودار دستگاه‌ها
    const deviceCtx = document.getElementById('device-chart').getContext('2d');
    if (window.deviceChart) {
        window.deviceChart.destroy();
    }
    window.deviceChart = new Chart(deviceCtx, {
        type: 'doughnut',
        data: {
            labels: ['PlayStation', 'Xbox'],
            datasets: [{
                data: stats.devices,
                backgroundColor: [
                    '#6c5ce7', '#00b894'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // ایجاد نمودار سرویس‌دهنده‌ها
    const providerCtx = document.getElementById('provider-chart').getContext('2d');
    if (window.providerChart) {
        window.providerChart.destroy();
    }
    window.providerChart = new Chart(providerCtx, {
        type: 'pie',
        data: {
            labels: ['ایرانسل', 'همراه اول', 'رایتل', 'شاتل'],
            datasets: [{
                data: stats.providers,
                backgroundColor: [
                    '#e84393', '#0984e3', '#fdcb6e', '#00b894'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    openModal('stats-modal');
}

// نمایش آمار DNSهای کاربر
function showUserDNSStats(dnsIndex, dnsAddress) {
    // ایجاد آمار تصادفی برای DNSهای کاربر
    const randomSatisfaction = Array(5).fill(0).map(() => Math.floor(Math.random() * 30) + 10);
    const randomDevices = [Math.floor(Math.random() * 50) + 30, Math.floor(Math.random() * 50) + 30];
    const randomProviders = Array(4).fill(0).map(() => Math.floor(Math.random() * 30) + 10);
    
    document.getElementById('stats-modal-title').textContent = `آمار DNS: ${dnsAddress}`;
    document.getElementById('stats-modal-desc').textContent = `اطلاعات آماری درباره عملکرد ${dnsAddress}`;
    
    // ایجاد نمودار رضایت کاربران
    const satisfactionCtx = document.getElementById('satisfaction-chart').getContext('2d');
    if (window.satisfactionChart) {
        window.satisfactionChart.destroy();
    }
    window.satisfactionChart = new Chart(satisfactionCtx, {
        type: 'bar',
        data: {
            labels: ['بسیار ضعیف', 'ضعیف', 'متوسط', 'خوب', 'عالی'],
            datasets: [{
                label: 'میزان رضایت',
                data: randomSatisfaction,
                backgroundColor: [
                    '#ff7675', '#fdcb6e', '#00cec9', '#74b9ff', '#55efc4'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'درصد کاربران'
                    }
                }
            }
        }
    });
    
    // ایجاد نمودار دستگاه‌ها
    const deviceCtx = document.getElementById('device-chart').getContext('2d');
    if (window.deviceChart) {
        window.deviceChart.destroy();
    }
    window.deviceChart = new Chart(deviceCtx, {
        type: 'doughnut',
        data: {
            labels: ['PlayStation', 'Xbox'],
            datasets: [{
                data: randomDevices,
                backgroundColor: [
                    '#6c5ce7', '#00b894'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // ایجاد نمودار سرویس‌دهنده‌ها
    const providerCtx = document.getElementById('provider-chart').getContext('2d');
    if (window.providerChart) {
        window.providerChart.destroy();
    }
    window.providerChart = new Chart(providerCtx, {
        type: 'pie',
        data: {
            labels: ['ایرانسل', 'همراه اول', 'رایتل', 'شاتل'],
            datasets: [{
                data: randomProviders,
                backgroundColor: [
                    '#e84393', '#0984e3', '#fdcb6e', '#00b894'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    openModal('stats-modal');
}

// باز کردن مودال افزودن DNS
function openAddDNSModal() {
    openModal('add-dns-modal');
}

// افزودن DNS جدید توسط کاربر
function addNewDNS(event) {
    event.preventDefault();
    
    const primary = document.getElementById('dns-primary').value;
    const secondary = document.getElementById('dns-secondary').value;
    const tagsInput = document.getElementById('dns-tags').value;
    
    // اعتبارسنجی آدرس IP
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(primary)) {
        alert('لطفاً یک آدرس IP معتبر برای DNS اولیه وارد کنید.');
        return;
    }
    
    if (secondary && !ipRegex.test(secondary)) {
        alert('لطفاً یک آدرس IP معتبر برای DNS ثانویه وارد کنید.');
        return;
    }
    
    // پردازش برچسب‌ها
    const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()) : [];
    
    // ایجاد DNS جدید
    const newDNS = {
        primary: primary,
        secondary: secondary || '',
        tags: tags,
        compatibility: getRandomCompatibility(false)
    };
    
    // افزودن به لیست DNSهای برگزیده کاربر
    userFeaturedDNS.push(newDNS);
    
    // ذخیره در localStorage
    localStorage.setItem('userFeaturedDNS', JSON.stringify(userFeaturedDNS));
    
    // به‌روزرسانی نمایش
    renderUserFeaturedDNS();
    
    // بستن مودال و ریست فرم
    closeModal();
    document.getElementById('add-dns-form').reset();
    
    alert('DNS جدید با موفقیت اضافه شد!');
}

// حذف DNS از لیست برگزیده کاربران
function removeUserDNS(index) {
    if (confirm('آیا از حذف این DNS اطمینان دارید؟')) {
        userFeaturedDNS.splice(index, 1);
        localStorage.setItem('userFeaturedDNS', JSON.stringify(userFeaturedDNS));
        renderUserFeaturedDNS();
    }
}

// افزودن DNS موجود به لیست برگزیده کاربران
function addToUserFeatured(dnsId) {
    const dns = dnsServers.find(server => server.id === dnsId);
    
    // بررسی وجود DNS در لیست
    const exists = userFeaturedDNS.some(server => server.primary === dns.primary);
    if (exists) {
        alert('این DNS قبلاً به لیست برگزیده شما اضافه شده است.');
        return;
    }
    
    // افزودن به لیست
    userFeaturedDNS.push({
        primary: dns.primary,
        secondary: dns.secondary,
        tags: dns.tags,
        compatibility: getRandomCompatibility(false)
    });
    
    // ذخیره در localStorage
    localStorage.setItem('userFeaturedDNS', JSON.stringify(userFeaturedDNS));
    
    // به‌روزرسانی نمایش
    renderUserFeaturedDNS();
    
    alert('DNS به لیست برگزیده شما اضافه شد!');
}

// باز کردن مودال ارسال DNS
function openSubmitModal() {
    openModal('submit-modal');
}

// ارسال DNS از طریق تلگرام
function submitDNS() {
    window.open('https://t.me/Parsapuoozs', '_blank');
}

// باز کردن پشتیبانی تلگرام
function openSupport() {
    window.open('https://t.me/Parsapuoozs', '_blank');
}

// پیوستن به کاربران
function joinUsers() {
    // بررسی اگر کاربر قبلاً پیوسته است
    if (localStorage.getItem('userJoined')) {
        alert('شما قبلاً به جمع کاربران ما پیوسته‌اید! از حمایت شما متشکریم.');
        return;
    }
    
    // افزایش تعداد کاربران
    usersCount++;
    
    // ذخیره در localStorage برای نگهداری در مرورگر کاربر
    localStorage.setItem('userJoined', 'true');
    localStorage.setItem('usersCount', usersCount);
    
    // غیرفعال کردن دکمه
    document.getElementById('joinButton').disabled = true;
    document.getElementById('joinButton').textContent = 'شما عضو شده‌اید';
    document.getElementById('joinButton').style.backgroundColor = '#888';
    
    // به‌روزرسانی شمارنده
    document.getElementById('usersCountDisplay').textContent = usersCount;
    document.getElementById('liveUsersCount').textContent = usersCount;
    
    // نمایش پیام تشکر
    alert('از پیوستن شما به جمع کاربران ما متشکریم!');
}

// مقداردهی اولیه
function init() {
    // نمایش پیام خوش‌آمدگویی
    showWelcomeMessage();
    
    // بارگذاری DNSهای برگزیده کاربر از localStorage
    const savedUserDNS = localStorage.getItem('userFeaturedDNS');
    if (savedUserDNS) {
        userFeaturedDNS = JSON.parse(savedUserDNS);
    }
    
    // تولید DNSهای برگزیده ماه
    renderFeaturedDNS();
    
    // تولید DNSهای برگزیده کاربران
    renderUserFeaturedDNS();
    
    // تولید لیست DNS
    renderDNSList(dnsServers);
    
    // تولید نظرات کاربران
    renderUserReviews();
    
    // بارگذاری تعداد کاربران از localStorage در صورت وجود
    const savedUsersCount = localStorage.getItem('usersCount');
    if (savedUsersCount) {
        usersCount = parseInt(savedUsersCount);
        document.getElementById('usersCountDisplay').textContent = usersCount;
        document.getElementById('liveUsersCount').textContent = usersCount;
    }
    
    // بررسی اگر کاربر قبلاً پیوسته است
    if (localStorage.getItem('userJoined')) {
        document.getElementById('joinButton').disabled = true;
        document.getElementById('joinButton').textContent = 'شما عضو شده‌اید';
        document.getElementById('joinButton').style.backgroundColor = '#888';
    }
    
    // افزودن رویداد به فرم
    document.getElementById('add-dns-form').addEventListener('submit', addNewDNS);
    
    // بستن مودال با کلیک خارج از آن
    window.addEventListener('click', function(event) {
        document.querySelectorAll('.modal').forEach(modal => {
            if (event.target === modal) {
                closeModal();
            }
        });
    });
}

// متغیرهای سراسری
let usersCount = 573;

// اجرای مقداردهی اولیه پس از بارگذاری کامل صفحه
document.addEventListener('DOMContentLoaded', init);