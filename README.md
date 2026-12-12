[**Live Demo – Decision Board**](https://decision-board-farid.netlify.app/)

# Decision Board

## 1. Layihə haqqında

Decision Board istifadəçilərə qərar verməyə kömək edən sadə veb tətbiqdir.

İstifadəçi yeni sual yarada, həmin suala müxtəlif seçimlər əlavə edə və seçimlərdən birini seçə bilər. Seçimlərin nəticələri faizlə göstərilir.

İstifadəçi bir neçə qərar yarada və onlar arasında keçid edə bilər.

## 2. İstifadə olunan texnologiyalar

Layihə aşağıdakı texnologiyalardan istifadə edilərək hazırlanıb:

- **React** – İstifadəçi interfeysini yaratmaq və komponentləri idarə etmək üçün.
- **JavaScript** – Layihənin funksiyalarını və məntiqini yazmaq üçün.
- **Tailwind CSS** – Səhifənin dizaynını və görünüşünü hazırlamaq üçün.
- **React Icons** – İkonlardan istifadə etmək üçün.
- **LocalStorage** – Məlumatları brauzerdə saxlamaq üçün.

## 3. Əsas funksiyalar (useDecisions.js)

`useDecisions.js` faylı layihənin əsas məlumatlarını və funksiyalarını idarə edir.

Bu faylda aşağıdakı funksiyalar mövcuddur:

- **addDecision()** – Yeni qərar yaradır və siyahıya əlavə edir.
- **deleteDecision()** – Seçilmiş qərarı siyahıdan silir.
- **addOption()** – Qərara yeni seçim əlavə edir.
- **selectOption()** – Seçimi müəyyən edir və səs saylarını yeniləyir.


## 4. Komponentlər (Components)

Layihə bir neçə React komponentindən ibarətdir:

- **App.jsx** – Əsas komponentdir. Digər komponentləri birləşdirir və səhifənin ümumi quruluşunu idarə edir.
- **Sidebar.jsx** – Qərarların siyahısını göstərir və onlar arasında keçid etməyə imkan verir.
- **DecisionBoard.jsx** – Seçilmiş qərarı, seçimləri, faizləri və nəticəni göstərir.
- **AddOptionForm.jsx** – Yeni seçim əlavə etmək üçün formdur.
- **NewDecisionModal.jsx** – Yeni qərar yaratmaq üçün açılan pəncərədir.

## 5. Məlumatların saxlanılması (LocalStorage)

Layihədə məlumatların saxlanılması üçün LocalStorage istifadə olunur.

Yaradılan qərarlar və seçimlər brauzerdə yadda saxlanılır. Səhifə yeniləndikdə əvvəlki məlumatlar yenidən yüklənir.

## 6. Təkrar kliklərin idarə edilməsi

Əgər istifadəçi başqa variantı seçərsə, əvvəlki seçimin səsi 1 azalır və yeni seçimin səsi 1 artır.

Bu yoxlama `selectOption()` funksiyasında həyata keçirilir.

## 7. Layihənin işə salınması

1. GitHub repository-ni kompüterə yükləyin.
2. Terminalda layihənin qovluğuna daxil olun.
3. Lazımi paketləri quraşdırın:`npm install`
4. Layihəni başladın:`npm run dev`
