import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  MessageSquareText,
  Compass,
  LayoutPanelLeft,
  Layers3,
  Hammer,
  KeyRound,
  AlertTriangle,
  FileCheck2,
  UserCheck,
  X,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ProjectCard } from '../components/ProjectCard';
import { LeadFormSection } from '../components/LeadFormSection';
import { SERVICE_GROUPS } from '../data/services';
import { PROJECTS } from '../data/projects';
import { STUDIO_METRICS } from '../data/studioStats';
import { GUIDES } from '../data/guides';
import type { ProjectCaseStudy, ShopCategory, SituationId } from '../types/domain';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onJumpToConsult: (preset?: {
    situation?: SituationId;
    category?: ShopCategory;
    note?: string;
    projectRef?: string;
  }) => void;
  leadPreset: {
    situation: SituationId;
    category: ShopCategory;
    note: string;
    projectRef?: string;
  };
}

interface ProcessBoxItem {
  num: string;
  title: string;
  shortDesc: string;
  Icon: typeof MessageSquareText;
}

const PROCESS_BOXES: ProcessBoxItem[] = [
  {
    num: '01',
    title: 'Tiếp nhận',
    shortDesc: 'Thu thập diện tích, công năng, ngân sách & phong thủy gia chủ.',
    Icon: MessageSquareText,
  },
  {
    num: '02',
    title: 'Khảo sát',
    shortDesc: 'Đo đạc khu đất xây mới hoặc đánh giá hiện trạng & rủi ro cải tạo.',
    Icon: Compass,
  },
  {
    num: '03',
    title: 'Đề xuất',
    shortDesc: 'KTS lên mặt bằng 2D tổng thể; chủ đầu tư chốt & tạm ứng 30%.',
    Icon: LayoutPanelLeft,
  },
  {
    num: '04',
    title: 'Thiết kế',
    shortDesc: 'Phối cảnh 3D, đánh giá chỉnh sửa & phát hành hồ sơ thi công.',
    Icon: Layers3,
  },
  {
    num: '05',
    title: 'Thi công',
    shortDesc: 'Gia công xưởng song song công trình, giám sát & nghiệm thu từng khâu.',
    Icon: Hammer,
  },
  {
    num: '06',
    title: 'Bàn giao',
    shortDesc: 'Nghiệm thu tổng thể, bàn giao công trình & bảo hành 12 tháng.',
    Icon: KeyRound,
  },
];

export function HomePage({
  onNavigate,
  onSelectProject,
  onJumpToConsult,
  leadPreset,
}: HomePageProps) {
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const featuredProjects = PROJECTS.slice(0, 3);
  const featuredGuides = GUIDES.slice(0, 3);

  return (
    <div>
      {/* Section 1: Hero Banner */}
      <section className="bg-[#1A130F] border-b border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div className="space-y-5">
                <p className="type-body font-semibold text-[#D4A853] tracking-wide">
                  Thiết kế Kiến trúc · Thi công Công trình · Nội thất trọn gói
                </p>
                <h1 className="type-title font-extrabold text-[#D4A853] tracking-tight text-balance">
                  THIẾT KẾ, THI CÔNG GIÁ VỪA TÚI
                </h1>
                <p className="type-body text-white leading-relaxed max-w-xl">
                  Đồng hành thiết kế và thi công Nhà phố, Biệt thự và Công trình dịch vụ (F&B, Nghỉ dưỡng, Kinh doanh khác). Làm đúng nhu cầu, đúng ngân sách và tối ưu công năng thực tế.
                </p>
              </div>

              <div className="pt-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToConsult()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4A853] hover:bg-[#E2BA6B] text-[#1A130F] type-body font-bold rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Liên hệ Kiến trúc sư</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/du-an')}
                    className="inline-flex items-center justify-center px-5 py-3.5 bg-[#241B15] hover:bg-[#2D221B] text-white border border-[#463529] type-body font-semibold rounded-lg transition-colors whitespace-nowrap"
                  >
                    Xem dự án thực tế
                  </button>
                </div>

                {/* Highlighted Construction Regions: Quảng Ngãi & TP. HCM */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#241B15] border border-[#D4A853]">
                  <MapPin className="w-4 h-4 text-[#D4A853] shrink-0" />
                  <span className="type-body font-bold text-[#D4A853]">
                    Khu vực thi công chính: QUẢNG NGÃI · TP. HCM
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#463529] bg-[#241B15]">
                <SafeImage
                  src="/src/assets/images/hero_retail_shop_1795355217276.jpg"
                  alt="Không gian công trình thiết kế và thi công bởi VỪA TÚI STUDIO"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width Quantitative Studio Proof Strip */}
          <div className="mt-10 pt-8 border-t border-[#463529] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="font-display-num type-title font-extrabold tracking-tight text-[#D4A853]">
                  {metric.value}
                </div>
                <div className="type-body font-semibold text-white">{metric.label}</div>
                <p className="type-body text-white/80 leading-relaxed">{metric.context}</p>
                {metric.footnote && (
                  <p className="type-body italic text-[#D4A853]">{metric.footnote}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Chúng tôi giúp gì? */}
      <section className="py-16 sm:py-20 bg-[#241B15]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="type-body font-semibold text-[#D4A853]">
                Phạm vi đáp ứng linh hoạt theo nhu cầu
              </span>
              <h2 className="type-title font-bold text-[#D4A853] mt-1.5 text-balance">
                Chúng tôi giúp được gì cho công trình của bạn?
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/dich-vu')}
              className="inline-flex items-center gap-1.5 type-body font-semibold text-[#D4A853] hover:text-[#E2BA6B] whitespace-nowrap shrink-0"
            >
              <span>Xem dịch vụ thiết kế - thi công</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_GROUPS.map((srv, idx) => (
              <div
                key={srv.id}
                className={`p-6 rounded-xl border border-[#463529] bg-[#1A130F] flex flex-col justify-between ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <h3 className="type-heading font-bold text-[#D4A853]">
                    {srv.index}. {srv.title}
                  </h3>
                  <p className="type-body text-white leading-relaxed">
                    {srv.summary}
                  </p>
                  <ul className="space-y-1.5 pt-2 type-body text-white/90">
                    {srv.deliverables.slice(0, 2).map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#D4A853] font-bold">·</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-4 border-t border-[#463529] type-body text-white/85">
                  <span className="font-semibold text-[#D4A853]">Phù hợp: </span>
                  {srv.suitableFor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Dự án thực tế */}
      <section className="py-16 sm:py-20 bg-[#1A130F] border-t border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="type-body font-semibold text-[#D4A853]">
                Chứng cứ công trình thực tế
              </span>
              <h2 className="type-title font-bold text-[#D4A853] mt-1.5 text-balance">
                Công trình đã bàn giao: Nhà phố, Biệt thự & Công trình dịch vụ
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/du-an')}
              className="inline-flex items-center gap-1.5 type-body font-semibold text-[#D4A853] hover:text-[#E2BA6B] whitespace-nowrap shrink-0"
            >
              <span>Xem tất cả {PROJECTS.length} công trình</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Quy trình làm việc */}
      <section className="py-16 sm:py-20 bg-[#241B15] border-t border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="type-body font-semibold text-[#D4A853]">
                Kiểm soát tiến độ & chất lượng
              </span>
              <h2 className="type-title font-bold text-[#D4A853] mt-1.5">
                Quy trình 6 bước từ tiếp nhận đến bàn giao
              </h2>
              <p className="type-body text-white/80 mt-2">
                Bấm vào từng bước để xem chi tiết phạm vi thực hiện và đầu ra cam kết.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/ve-chung-toi')}
              className="inline-flex items-center gap-1.5 type-body font-semibold text-[#D4A853] hover:text-[#E2BA6B] whitespace-nowrap shrink-0"
            >
              <span>Xem năng lực đội ngũ KTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 6 Large Interactive Step Boxes (Details Hidden Until Selected) */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            role="tablist"
            aria-label="Quy trình 6 bước"
          >
            {PROCESS_BOXES.map((step) => {
              const Icon = step.Icon;
              const isSelected = selectedStep === step.num;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() =>
                    setSelectedStep((prev) => (prev === step.num ? null : step.num))
                  }
                  className={`p-6 sm:p-7 min-h-[188px] rounded-xl border text-left flex flex-col justify-between gap-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4A853] border-[#D4A853] text-[#1A130F] shadow-xl'
                      : 'bg-[#1A130F] border-[#463529] text-white hover:border-[#D4A853]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 w-full">
                    <div>
                      <div
                        className={`font-mono-num type-body font-bold ${
                          isSelected ? 'text-[#1A130F]' : 'text-[#D4A853]'
                        }`}
                      >
                        Bước {step.num}
                      </div>
                      <h3
                        className={`type-heading font-bold mt-1 ${
                          isSelected ? 'text-[#1A130F]' : 'text-[#D4A853]'
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-[#1A130F] border-[#1A130F] text-[#D4A853]'
                          : 'bg-[#241B15] border-[#463529] text-[#D4A853]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="space-y-3 w-full">
                    <p
                      className={`type-body leading-relaxed ${
                        isSelected ? 'text-[#1A130F] font-medium' : 'text-white/90'
                      }`}
                    >
                      {step.shortDesc}
                    </p>
                    <div
                      className={`inline-flex items-center gap-1.5 type-body font-semibold ${
                        isSelected ? 'text-[#1A130F]' : 'text-[#D4A853]'
                      }`}
                    >
                      <span>{isSelected ? 'Đang xem chi tiết' : 'Xem chi tiết'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Expandable Detail Panel for the Selected Step */}
          {selectedStep && (
            <div
              role="tabpanel"
              aria-label={`Chi tiết bước ${selectedStep}`}
              className="bg-[#1A130F] border border-[#D4A853] rounded-xl p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              {selectedStep === '01' && (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#463529]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#241B15] border border-[#463529] flex items-center justify-center shrink-0">
                        <MessageSquareText className="w-5 h-5 text-[#D4A853]" />
                      </div>
                      <div>
                        <div className="font-mono-num type-body font-bold text-[#D4A853]">Bước 01</div>
                        <h3 className="type-heading font-bold text-[#D4A853]">Tiếp nhận</h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Đóng chi tiết bước 01"
                      onClick={() => setSelectedStep(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241B15] border border-[#463529] text-white hover:border-[#D4A853] hover:text-[#D4A853] type-body font-semibold"
                    >
                      <span>Thu gọn</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="type-body font-semibold text-white">
                    Lắng nghe nhu cầu công trình & chốt bộ dữ liệu đầu vào:
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 type-body text-white/90">
                    <li className="p-3.5 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Diện tích xây dựng</strong> & quy mô tầng cao dự kiến
                      </span>
                    </li>
                    <li className="p-3.5 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Nhu cầu công năng</strong> sử dụng thực tế từng khu vực
                      </span>
                    </li>
                    <li className="p-3.5 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Vấn đề cần giải quyết</strong> (ánh sáng, thông thoáng, lối đi)
                      </span>
                    </li>
                    <li className="p-3.5 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Ngân sách dự kiến</strong> & mức đầu tư ưu tiên
                      </span>
                    </li>
                    <li className="md:col-span-2 p-3.5 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Thông tin gia chủ (Năm sinh · Mệnh trạch)</strong> để chốt phương án <strong className="text-white font-semibold">phong thủy</strong>
                      </span>
                    </li>
                  </ul>

                  <div className="pt-4 border-t border-[#463529] type-body text-white/85">
                    <span className="font-semibold text-[#D4A853]">Đầu ra: </span>
                    Chốt mục tiêu công năng & mốc <strong className="text-white font-semibold">bàn giao dự kiến</strong>.
                  </div>
                </>
              )}

              {selectedStep === '02' && (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#463529]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#241B15] border border-[#463529] flex items-center justify-center shrink-0">
                        <Compass className="w-5 h-5 text-[#D4A853]" />
                      </div>
                      <div>
                        <div className="font-mono-num type-body font-bold text-[#D4A853]">Bước 02</div>
                        <h3 className="type-heading font-bold text-[#D4A853]">Khảo sát</h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Đóng chi tiết bước 02"
                      onClick={() => setSelectedStep(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241B15] border border-[#463529] text-white hover:border-[#D4A853] hover:text-[#D4A853] type-body font-semibold"
                    >
                      <span>Thu gọn</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-[#241B15] border border-[#463529] space-y-2.5">
                      <div className="type-body font-bold text-[#D4A853]">
                        Công trình xây mới
                      </div>
                      <ul className="space-y-2 type-body text-white/90">
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A853] font-bold shrink-0">•</span>
                          <span>
                            Khảo sát khu đất: <strong className="text-white font-semibold">Vị trí · Hướng · Cao độ</strong>
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A853] font-bold shrink-0">•</span>
                          <span>
                            Ghi nhận các <strong className="text-white font-semibold">điều kiện tự nhiên đặc biệt</strong> (nắng, gió, địa chất)
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-lg bg-[#241B15] border border-[#463529] space-y-2.5">
                      <div className="flex items-center gap-2 type-body font-bold text-[#D4A853]">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>Công trình cải tạo</span>
                      </div>
                      <ul className="space-y-2 type-body text-white/90">
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A853] font-bold shrink-0">•</span>
                          <span>
                            <strong className="text-white font-semibold">Đánh giá chất lượng hiện trạng</strong> (kết cấu, điện nước, thấm dột)
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#D4A853] font-bold shrink-0">•</span>
                          <span>
                            <strong className="text-white font-semibold">Cảnh báo rủi ro</strong> kỹ thuật trước khi phá dỡ
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#463529] type-body text-white/85">
                    <span className="font-semibold text-[#D4A853]">Đầu ra: </span>
                    Biên bản đo đạc & hiện trạng làm căn cứ thiết kế 2D.
                  </div>
                </>
              )}

              {selectedStep === '03' && (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#463529]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#241B15] border border-[#463529] flex items-center justify-center shrink-0">
                        <LayoutPanelLeft className="w-5 h-5 text-[#D4A853]" />
                      </div>
                      <div>
                        <div className="font-mono-num type-body font-bold text-[#D4A853]">Bước 03</div>
                        <h3 className="type-heading font-bold text-[#D4A853]">Đề xuất</h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Đóng chi tiết bước 03"
                      onClick={() => setSelectedStep(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241B15] border border-[#463529] text-white hover:border-[#D4A853] hover:text-[#D4A853] type-body font-semibold"
                    >
                      <span>Thu gọn</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-[#241B15] border border-[#463529] space-y-1.5">
                      <div className="type-body font-bold text-[#D4A853]">
                        Kiến trúc sư thực hiện
                      </div>
                      <p className="type-body text-white/90">
                        Dựa trên dữ liệu Bước 2, đề xuất <strong className="text-white font-semibold">mặt bằng 2D công năng tổng thể</strong>.
                      </p>
                    </div>

                    <div className="p-4 rounded-lg bg-[#241B15] border border-[#463529] space-y-1.5">
                      <div className="flex items-center gap-2 type-body font-bold text-[#D4A853]">
                        <UserCheck className="w-4 h-4 shrink-0" />
                        <span>Khách hàng phối hợp</span>
                      </div>
                      <p className="type-body text-white/90">
                        <strong className="text-white font-semibold">Chốt phương án</strong> bố trí & <strong className="text-[#D4A853] font-semibold">thanh toán 30%</strong> giá trị hợp đồng.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-[#2D221B] border border-[#D4A853]/50 flex items-start gap-2.5 type-body text-white/90">
                    <FileCheck2 className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#D4A853] font-semibold">Lưu ý: </strong>
                      Mặt bằng 2D bám sát <strong className="text-white font-semibold">Giấy phép xây dựng</strong> do Chủ đầu tư hoặc đơn vị cộng tác thiết kế cung cấp.
                    </span>
                  </div>
                </>
              )}

              {selectedStep === '04' && (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#463529]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#241B15] border border-[#463529] flex items-center justify-center shrink-0">
                        <Layers3 className="w-5 h-5 text-[#D4A853]" />
                      </div>
                      <div>
                        <div className="font-mono-num type-body font-bold text-[#D4A853]">Bước 04</div>
                        <h3 className="type-heading font-bold text-[#D4A853]">Thiết kế</h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Đóng chi tiết bước 04"
                      onClick={() => setSelectedStep(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241B15] border border-[#463529] text-white hover:border-[#D4A853] hover:text-[#D4A853] type-body font-semibold"
                    >
                      <span>Thu gọn</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 type-body text-white/90">
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">KTS: </strong>
                        Cung cấp <strong className="text-white font-semibold">hình ảnh 3D công trình</strong> dựa trên mặt bằng thống nhất ở <strong className="text-white font-semibold">Bước 3</strong>
                      </span>
                    </li>
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Chủ đầu tư: </strong>
                        <strong className="text-white font-semibold">Đánh giá & Chỉnh sửa</strong>
                      </span>
                    </li>
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Hai bên thống nhất: </strong>
                        <strong className="text-white font-semibold">Chi tiết phương án thiết kế</strong> & <strong className="text-white font-semibold">tổng giá trị thi công</strong>
                      </span>
                    </li>
                  </ul>

                  <div className="p-4 rounded-lg bg-[#2D221B] border border-[#D4A853]/50 flex items-start gap-2.5 type-body text-white/90">
                    <FileCheck2 className="w-4 h-4 text-[#D4A853] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#D4A853] font-semibold">Đầu ra: </strong>
                      KTS phát hành <strong className="text-white font-semibold">hồ sơ thiết kế thi công & đấu thầu</strong>.
                    </span>
                  </div>
                </>
              )}

              {selectedStep === '05' && (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#463529]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#241B15] border border-[#463529] flex items-center justify-center shrink-0">
                        <Hammer className="w-5 h-5 text-[#D4A853]" />
                      </div>
                      <div>
                        <div className="font-mono-num type-body font-bold text-[#D4A853]">Bước 05</div>
                        <h3 className="type-heading font-bold text-[#D4A853]">Thi công</h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Đóng chi tiết bước 05"
                      onClick={() => setSelectedStep(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241B15] border border-[#463529] text-white hover:border-[#D4A853] hover:text-[#D4A853] type-body font-semibold"
                    >
                      <span>Thu gọn</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 type-body text-white/90">
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Gia công tại xưởng</strong> song song phần thô để rút ngắn thời gian
                      </span>
                    </li>
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Thi công & giám sát</strong> trực tiếp, báo cáo tiến độ qua Zalo
                      </span>
                    </li>
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Nghiệm thu từng khâu</strong> (điện nước âm, chống thấm, hoàn thiện)
                      </span>
                    </li>
                  </ul>

                  <div className="pt-4 border-t border-[#463529] type-body text-white/85">
                    <span className="font-semibold text-[#D4A853]">Đầu ra: </span>
                    Công trình hoàn thiện đúng thiết kế, đúng vật tư cam kết.
                  </div>
                </>
              )}

              {selectedStep === '06' && (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#463529]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#241B15] border border-[#463529] flex items-center justify-center shrink-0">
                        <KeyRound className="w-5 h-5 text-[#D4A853]" />
                      </div>
                      <div>
                        <div className="font-mono-num type-body font-bold text-[#D4A853]">Bước 06</div>
                        <h3 className="type-heading font-bold text-[#D4A853]">Bàn giao</h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Đóng chi tiết bước 06"
                      onClick={() => setSelectedStep(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241B15] border border-[#463529] text-white hover:border-[#D4A853] hover:text-[#D4A853] type-body font-semibold"
                    >
                      <span>Thu gọn</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 type-body text-white/90">
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Nghiệm thu tổng thể</strong> & kiểm tra vận hành toàn bộ hệ thống
                      </span>
                    </li>
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Bàn giao công trình</strong> hoàn chỉnh đúng tiến độ cam kết
                      </span>
                    </li>
                    <li className="p-4 rounded-lg bg-[#241B15] border border-[#463529] flex items-start gap-2">
                      <span className="text-[#D4A853] font-bold shrink-0">•</span>
                      <span>
                        <strong className="text-[#D4A853] font-semibold">Bảo hành 12 tháng</strong> kết cấu, điện nước & nội thất xưởng
                      </span>
                    </li>
                  </ul>

                  <div className="pt-4 border-t border-[#463529] type-body text-white/85">
                    <span className="font-semibold text-[#D4A853]">Đầu ra: </span>
                    Hồ sơ hoàn công, biên bản bàn giao & sổ bảo hành.
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Kiến thức & kinh nghiệm */}
      <section className="py-16 sm:py-20 bg-[#1A130F] border-t border-[#463529]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="type-body font-semibold text-[#D4A853]">
                Cẩm nang cho chủ đầu tư
              </span>
              <h2 className="type-title font-bold text-[#D4A853] mt-1.5">
                Kiến thức thực chiến: Checklist & lựa chọn vật liệu
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/cam-nang')}
              className="inline-flex items-center gap-1.5 type-body font-semibold text-[#D4A853] hover:text-[#E2BA6B] whitespace-nowrap shrink-0"
            >
              <span>Đọc toàn bộ cẩm nang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGuides.map((guide) => (
              <article
                key={guide.id}
                className="p-6 rounded-xl border border-[#463529] bg-[#241B15] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="type-body text-white/85">
                    <span className="font-semibold text-[#D4A853]">{guide.situationLabel}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="type-heading font-bold text-[#D4A853] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="type-body text-white leading-relaxed">{guide.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/cam-nang')}
                  className="inline-flex items-center gap-1.5 type-body font-semibold text-[#D4A853] hover:text-[#E2BA6B] self-start"
                >
                  <span>Xem checklist chi tiết</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Nhận tư vấn */}
      <LeadFormSection
        id="home-lead-form"
        defaultSituation={leadPreset.situation}
        defaultCategory={leadPreset.category}
        defaultNote={leadPreset.note}
        projectRef={leadPreset.projectRef}
        onNavigatePrivacy={() => onNavigate('/chinh-sach-bao-mat')}
      />
    </div>
  );
}
