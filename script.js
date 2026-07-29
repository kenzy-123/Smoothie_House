const menuConfig = [
      { 
        id: 'smoothie', 
        name: 'سموزي فواكه فريش', 
        items: [
          { name: 'سموزي مانجو فريش', price: 90, img: 'images/images (4).jpg', desc: 'مانجو طازجة ومجمدة مع ثلج مجروش وعسل طبيعي.' },
          { name: 'سموزي فراولة ديلايت', price: 95, img: 'images/images (5).jpg', desc: 'فراولة غنية بالفيتامينات مع لمسة من اللبن الفريش.' },
          { name: 'سموزي تووت مشكل', price: 100, img: 'images/images (6).jpg', desc: 'توت بري وعليق أسود لتجربة انتعاش لا تُنسى.' },
          { name: 'سموزي جوافة بالنعناع', price: 85, img: 'images/images (7).jpg', desc: 'جوافة بيضاء طازجة مع أوراق النعناع البري المنعش.' }
        ]
      },
      { 
        id: 'tropical', 
        name: 'مكسات استوائية', 
        items: [
          { name: 'بينا كولادا استوائي', price: 110, img: 'images/images (1).jpg', desc: 'مزيج ساحر من الأناناس الطازج وحليب جوز الهند الفاخر.' },
          { name: 'بااشن فروت مانجو رويال', price: 115, img: 'images/images (2).jpg', desc: 'نكهات الباشن فروت الاستوائية اللاذعة مع حلاوة المانجو.' },
          { name: 'كوكتيل الجنة الاستوائية', price: 105, img: 'images/images (3).jpg', desc: 'مزيج المانجو والأناناس والكيوي الطبيعي.' }
        ]
      },
      { 
        id: 'mojito', 
        name: 'موهيتو ومنعشات', 
        items: [
          { name: 'موهيتو ناعناع كلاسيك', price: 85, img: 'images/images (8).jpg', desc: 'صودا منعشة مع ليمون طازج وأوراق النعناع والثلج المجروش.' },
          { name: 'موهيتو بلو كيرواساو', price: 90, img: 'images/images (9).jpg', desc: 'نكهة الكيرواساو الزرقاء الصيفية مع الصودا والليمون.' },
          { name: 'موهيتو رمان أحمر', price: 95, img: 'images/images (10).jpg', desc: 'حبات الرمان الطازجة مع صوص الرمان وصودا الانتعاش.' }
        ]
      },
      { 
        id: 'protein', 
        name: 'بروتين واكسبلور', 
        items: [
          { name: 'سموزي طاقة الفول السوداني', price: 125, img: 'images/images (11).jpg', desc: 'زبدة الفول السوداني، موز، حليب الشوفان وبروتين فانيليا.' },
          { name: 'شيك بروتين الشوكولاتة', price: 130, img: 'images/images (12).jpg', desc: 'كاكاو خام صحي مع واي بروتين وموز فريش.' }
        ]
      },
      { 
        id: 'iced-coffee', 
        name: 'قهوة مثلجة وباردة', 
        items: [
          { name: 'آيس كراميل ماكياتو', price: 95, img: 'images/images (13).jpg', desc: 'إسبريسو غني مع حليب بارد وخطوط صوص الكراميل الفاخر.' },
          { name: 'آيس سبانش لاتيه', price: 100, img: 'images/images (14).jpg', desc: 'إسبريسو مع الحليب المكلى المحلى والثلج.' },
          { name: 'فرابتشينو موكا بارد', price: 105, img: 'images/images (15).jpg', desc: 'قهوة ممزوجة بالثلج والشوكولاتة ومزينة بالكريمة.' }
        ]
      },
      { 
        id: 'dessert-shake', 
        name: 'ميلك شيك ملكي', 
        items: [
          { name: 'ميلك شيك أوريو فانيليا', price: 110, img: 'images/images (16).jpg', desc: 'آيس كريم فانيليا غني مع بسكويت الأوريو المطحون والحليب.' },
          { name: 'ميلك شيك نوتيلا كراميل', price: 120, img: 'images/images (17).jpg', desc: 'شوكولاتة النوتيلا الإيطالية الشهية مع آيس كريم الشوكولاتة.' }
        ]
      }
    ];

    const nav = document.getElementById('mainNavigation');
    const container = document.getElementById('menuContent');
    const menuToggleBtn = document.getElementById('menuToggleBtn');

    // تفعيل زر القائمة المنسدلة في الشاشات الصغيرة
    menuToggleBtn.addEventListener('click', () => {
      nav.classList.toggle('show');
    });

    menuConfig.forEach(cat => {
      // إنشاء أزرار التنقل في الناف بار
      const btn = document.createElement('a');
      btn.href = `#${cat.id}`;
      btn.className = 'nav-btn';
      btn.innerText = cat.name;
      nav.appendChild(btn);

      // إغلاق القائمة في الموبايل عند الضغط على أي زر قسم
      btn.addEventListener('click', () => {
        if(window.innerWidth <= 768) {
          nav.classList.remove('show');
        }
      });

      // بناء عناصر المشروبات الخاصة بكل قسم
      let gridHTML = '';
      cat.items.forEach(item => {
        gridHTML += `
          <div class="food-card">
            <div class="badge-price">${item.price} جنيه</div>
            <div class="card-image-container" style="width: 100%; height: 220px; overflow: hidden; border-top-left-radius: 12px; border-top-right-radius: 12px;">
              <img src="${item.img}" alt="${item.name}" loading="lazy">
            </div>
            <div class="food-info">
              <h3>${item.name}</h3>
              <p>${item.desc}</p>
            </div>
          </div>
        `;
      });

      // إضافة القسم للـ DOM الرئيسي
      const wrapper = document.createElement('div');
      wrapper.className = 'category-container';
      wrapper.id = cat.id;
      wrapper.innerHTML = `
        <div class="category-label">
          <h2>🍹 ${cat.name}</h2>
          <div class="dot-line"></div>
        </div>
        <div class="grid-layout">${gridHTML}</div>
      `;
      container.appendChild(wrapper);
    });

    // تفاعل التمرير وتحديد القسم النشط تلقائياً في الناف بار
    const links = document.querySelectorAll('.nav-btn');
    const sectionsElements = document.querySelectorAll('.category-container');

    window.addEventListener('scroll', () => {
      let activeId = "";
      sectionsElements.forEach(s => {
        if (window.scrollY >= s.offsetTop - 140) activeId = s.id;
      });

      links.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === `#${activeId}`) {
          l.classList.add('active');
          l.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    });

    if(links[0]) links[0].classList.add('active');