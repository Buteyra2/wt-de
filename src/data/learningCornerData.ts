import { LearningArticle, InformativeTip } from '../types';

export const learningArticles: LearningArticle[] = [
  {
    id: 'art-1',
    title: 'ADHD ve Yürütücü İşlevler: Zihinsel Yönetici Nasıl Çalışır?',
    category: 'executive_functions',
    categoryLabel: 'Yürütücü İşlevler',
    readTime: '4 dk okuma',
    summary: 'Yürütücü işlevler; planlama, odaklanma, hafızada tutma ve çoklu görevleri yönetme becerileridir. ADHD\'de bu sistemin nasıl etkilendiğini anlamak suçluluk duygusunu azaltır.',
    content: [
      'Yürütücü işlevler, beynin prefrontal korteks bölgesinde yönetilen zihinsel kontrol mekanizmalarıdır. Prof. Dr. Russell Barkley\'in modeline göre ADHD, bilgi eksikliği değil; bilinen bilginin eylem anında uygulanmasını düzenleyen yürütücü mekanizmanın gecikmesidir.',
      'Bu işlevler çalışma belleği (working memory), duygusal özdenetim, göreve başlama ve zaman algısını kapsar. Bir işi yapmak istemenize rağmen başlayamamanız "tembellik" veya "iradesizlik" değil, nörobiyolojik bir dopamin iletim farkıdır.',
      'Dışsal yapılandırma (kontrol listeleri, görsel hatırlatıcılar, ortam sesleri) beynin prefrontal korteksine destek olarak yürütücü işlev yükünü hafifletir.'
    ],
    practicalTips: [
      'Gereken adımları aklında tutmak yerine mutlaka kağıda veya ekrana dökün (Dışsal Hafıza).',
      'Bir işe başlarken gereken tüm materyalleri önceden masaya hazırlayın.',
      'Kendinize kızmak yerine ortamı sakinleştirip engelleri azaltın.'
    ],
    sources: [
      {
        name: 'Barkley, R. A. (1997). ADHD and the nature of self-control. Guilford Press.',
        organization: 'Guilford Press & Journal of Attention Disorders',
        url: 'https://chadd.org/about-adhd/executive-functioning/'
      },
      {
        name: 'CDC — Attention-Deficit / Hyperactivity Disorder Research',
        organization: 'Centers for Disease Control and Prevention (CDC)',
        url: 'https://www.cdc.gov/adhd/data/'
      }
    ]
  },
  {
    id: 'art-2',
    title: 'Zaman Algısı ve "Zaman Körlüğü" (Time Blindness)',
    category: 'time',
    categoryLabel: 'Zaman Yönetimi',
    readTime: '3 dk okuma',
    summary: 'ADHD\'de zaman "Şu An" ve "Şu An Değil" olarak algılanma eğilimindedir. Zaman körlüğünü aşmanın bilimsel yöntemleri.',
    content: [
      'ADHD araştırmaları, dikkat eksikliği yaşayan bireylerin zaman aralıklarını tahmin etmede ve gelecekteki bir teslim tarihinin aciliyetini hissetmede farklı bir nörobiyolojik deneyim yaşadığını göstermektedir. Bu duruma literatürde "Time Blindness" (Zaman Körlüğü) adı verilir.',
      'Geleneksel saatler yerine kalan süreyi alan olarak gösteren dairesel görsel sayaçlar (Mindora Odak Modundaki gibi), soyut zaman kavramını somut bir nesneye dönüştürür.',
      'Ayrıca bir görevin gerçekte ne kadar süreceğini aşırı küçümseme veya aşırı büyütme eğilimi çok yaygındır. Görevi mikro adımlara bölmek bu algıyı dengeler.'
    ],
    practicalTips: [
      'Rakamlarla değil, görsel pasta grafiği veya dairesel azalan sayaçlarla çalışın.',
      'İşlerinizin kaç dakika sürdüğünü tahmin edip bitince gerçek süreyi kaydedin.',
      'Geçiş anları için 5-10 dakikalık "tampon süreler" bırakın.'
    ],
    sources: [
      {
        name: 'NIMH — Attention-Deficit/Hyperactivity Disorder (ADHD)',
        organization: 'National Institute of Mental Health (NIMH)',
        url: 'https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd'
      },
      {
        name: 'CHADD — Time Management and ADHD',
        organization: 'Children and Adults with Attention-Deficit/Hyperactivity Disorder',
        url: 'https://chadd.org/'
      }
    ]
  },
  {
    id: 'art-3',
    title: 'Göreve Başlama Felci (Task Initiation Paralysis) Nasıl Çözülür?',
    category: 'initiation',
    categoryLabel: 'Göreve Başlama',
    readTime: '4 dk okuma',
    summary: 'Yapmanız gereken bir işin karşısında saatlerce donup kalmak neden olur ve nasıl aşılır?',
    content: [
      'Bir göreve başlamak, beyinde yüksek düzeyde enerji ve dopamin talep eden bir "eşik aşma" eylemidir. Görev belirsiz veya çok parçalı olduğunda beyin bunu bir tehdit veya bunaltı olarak algılar ve "donma" (freeze) tepkisi verir.',
      'Çözüm görevin büyüklüğünü azaltmak değil, ilk temas anını gülünç derecede küçültmektir. Örneğin "Odamı toparlamak" yerine "Yerdeki boş bardağı mutfağa götürmek".',
      'İlk mikroskopik adım tamamlandığında, beynin ödül mekanizması devreye girer ve bir sonraki adımı atmak için gereken kimyasal ivmeyi sağlar.'
    ],
    practicalTips: [
      'Birlikte Başlayalım özelliğini kullanarak yalnızca sıradaki tek adımı görün.',
      'Kendinize 2 dakika kuralı koyun: "Sadece 2 dakika bakıp kapatabilirim".',
      'Görevin başına geçmeden önce su için ve ortamdaki dağınıklığı tek bir yüzeye itin.'
    ],
    sources: [
      {
        name: 'NHS UK — Attention deficit hyperactivity disorder (ADHD)',
        organization: 'National Health Service (NHS)',
        url: 'https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/'
      },
      {
        name: 'American Psychological Association (APA) — Procrastination and Executive Function',
        organization: 'APA',
        url: 'https://www.apa.org/topics/adhd'
      }
    ]
  },
  {
    id: 'art-4',
    title: 'Aktif Hatırlama ve Feynman Tekniği ile Sakin Öğrenme',
    category: 'learning',
    categoryLabel: 'Öğrenme Yöntemleri',
    readTime: '5 dk okuma',
    summary: 'Saatlerce altını çizerek okumak yerine aktif geri çağırma (Active Recall) beyni uyanık ve ilgili tutar.',
    content: [
      'Pasif okuma (kitabın altını sarı kalemle çizmek), beyne "anladım" hissi veren ama hafızaya kaydetmeyen bilişsel bir illüzyondur. ADHD beyni pasif eylemlerde hızla dikkatini kaybeder.',
      'Aktif Hatırlama (Active Recall): Bir sayfayı okuduktan sonra kitabı kapatıp "Ben az önce ne öğrendim?" sorusuna kendi cümlelerinizle cevap vermektir. Bu çaba sinaptik bağları güçlendirir.',
      'Feynman Tekniği: Karmaşık bir konuyu sanki 10 yaşındaki bir çocuğa anlatıyormuş gibi en sade dille özetlemektir. Takıldığınız yerler, tam olarak konunun anlaşılmayan kısımlarını gösterir.'
    ],
    practicalTips: [
      'Okuduğunuz her sayfadan sonra kitabı kapatıp 1 cümlelik özet söyleyin.',
      'Ders çalışırken soruları önce kendiniz çözmeye çalışın, hata yapmaktan korkmayın.',
      'Odak sürenizi 25 dakikayı geçmeyecek şekilde planlayıp aralarda su için.'
    ],
    sources: [
      {
        name: 'Dunlosky, J. et al. (2013). Improving Students’ Learning With Effective Learning Techniques.',
        organization: 'Association for Psychological Science (APS)',
        url: 'https://journals.sagepub.com/doi/10.1177/1529100612453266'
      }
    ]
  },
  {
    id: 'art-5',
    title: 'Erteleme, Suçluluk Döngüsü ve Özşefkat (Self-Compassion)',
    category: 'procrastination',
    categoryLabel: 'Erteleme ve Özşefkat',
    readTime: '4 dk okuma',
    summary: 'Kendinizi azarlamak üretkenliği artırmaz; stres hormonlarını artırarak felci pekiştirir. Bilimsel özşefkat yaklaşımı.',
    content: [
      'Çoğu insan ertelemenin bir zaman yönetimi problemi olduğunu sanır; oysa Dr. Tim Pychyl ve araştırma ekibinin gösterdiği gibi erteleme bir "duygu düzenleme" (emotion regulation) meselesidir.',
      'Bir iş sizi kaygılandırdığında veya yetersiz hissettirdiğinde beyin o işten uzaklaşarak anlık rahatlama arar. Ardından gelen suçluluk ve kendini suçlama ise kortizolü yükselterek ertesi gün başlamayı daha da zorlaştırır.',
      'Dr. Kristin Neff\'in araştırmaları, erteledikten sonra kendine nazik davranan bireylerin, kendilerini acımasızca eleştirenlere kıyasla bir sonraki göreve çok daha hızlı ve başarılı başladığını kanıtlamaktadır.'
    ],
    practicalTips: [
      'Günü kaçırdığınızda "Yarın yeni bir başlangıç, kendime şefkat gösteriyorum" deyin.',
      'Alışkanlık zinciri koptuğunda ceza vermeyin, hiçbir şey olmamış gibi devam edin.',
      'Küçük zaferlerinizi (bir bardak su içmek gibi) küçümsemeyin.'
    ],
    sources: [
      {
        name: 'Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself.',
        organization: 'Self and Identity Journal',
        url: 'https://self-compassion.org/the-research/'
      },
      {
        name: 'Pychyl, T. A., & Sirois, F. M. (2016). Procrastination, Emotion Regulation, and Well-Being.',
        organization: 'Academic Press / Elsevier',
        url: 'https://www.sciencedirect.com/book/9780128028629/procrastination-health-and-well-being'
      }
    ]
  }
];

export const informativeTips: InformativeTip[] = [
  {
    id: 'tip-1',
    topic: 'Böl ve Yönet',
    title: 'Büyük Görevleri Mikro Parçalara Ayırmak',
    tip: 'Beynimiz 3 saatlik soyut bir hedefi tehdit gibi algılar. Görevi ilk 5 dakikada yapılabilecek somut tek bir harekete indirmek yürütücü işlev eşiğini %70 oranında düşürür.',
    sourceNote: 'Kaynak: Barkley Executive Functioning Model (CHADD)'
  },
  {
    id: 'tip-2',
    topic: 'Ortam Gürültüsü',
    title: 'Neden Pembe ve Kahverengi Gürültü İyi Gelir?',
    tip: 'Pembe ve kahverengi gürültü frekansları, dış ortamdaki ani ses değişimlerini maskeleyerek beynin uyarılma eşiğini (stokastik rezonans) dengeler ve dikkat sürdürmeyi kolaylaştırır.',
    sourceNote: 'Kaynak: Journal of Child Psychology and Psychiatry & NIMH'
  },
  {
    id: 'tip-3',
    topic: 'Zihin Boşaltma',
    title: 'Çalışma Belleğini (Working Memory) Boşaltmak',
    tip: 'Kısa süreli hafızamız aynı anda en fazla 3-4 bilgiyi tutabilir. Aklınıza gelenleri anında Zihin Boşaltma kutusuna yazmak, beynin odaklanma enerjisini serbest bırakır.',
    sourceNote: 'Kaynak: Miller, G. A. / Baddeley Working Memory Model'
  },
  {
    id: 'tip-4',
    topic: 'Dinlenme Molaları',
    title: 'Molalarda Ekrandan Uzak Durmak',
    tip: 'Çalışma molasında sosyal medyaya bakmak beyni dinlendirmez, yeni veri bombardımanı başlatır. Molada balkona çıkmak veya su içmek prefrontal kortekse gerçek toparlanma sağlar.',
    sourceNote: 'Kaynak: Attention Restoration Theory (Kaplan & Kaplan)'
  }
];

