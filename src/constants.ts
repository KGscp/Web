import { Planet, SimulationObject, Environment } from './types';

export const PLANETS: Planet[] = [
  {
    id: 'earth',
    name: 'Trái Đất',
    tagline: 'Hành tinh xanh',
    description: 'Hành tinh thứ ba tính từ Mặt Trời và là thiên thể duy nhất được biết đến hiện nay có sự sống. Bề mặt Trái Đất chủ yếu là nước, tạo nên màu xanh đặc trưng khi nhìn từ vũ trụ.',
    distance: '149.6M km',
    orbit: '365.25 ngày',
    gravity: '9.807 m/s²',
    temperature: '15°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAauww2jNDrkhVl8EMYlQ0IEcla1CFMj-q3MM20IuXtetWLcrWAnydnbX0PATXtrsHpg8aqd1qY8kEW_Szaf32Se-201R_wG-o8sek61Ja7_j4e-FODbWfF-g2mnIaLHqqodcbmeUH53OF16cjjkbPHxjLWew42laXKQGs9ALxhwbWnHkIkih93ewEFhu_U9J2PY4BKJIUfsVrsLFcjtWKyn9_3SO7nCrLUO7HIpz-4u1J60C1t2wJf01mYySbs6oJFAgxf5SQ7lYB-',
    color: '#13c8ec',
    order: 'Hành tinh thứ 3',
    details: {
      overview: 'Trái Đất là hành tinh duy nhất được biết đến có sự sống. Với 71% bề mặt là nước, nó được gọi là "Hành tinh xanh". Bầu khí quyển giàu oxy và nitơ bảo vệ chúng ta khỏi bức xạ mặt trời.',
      structure: 'Trái Đất có cấu trúc phân lớp: lớp vỏ đá mỏng bên ngoài, lớp manti dày đặc và lõi sắt-niken nóng chảy. Lõi trong cùng là chất rắn do áp suất cực lớn.',
      surface: 'Bề mặt Trái Đất rất đa dạng với núi cao, vực sâu, đại dương bao la và các mảng kiến tạo không ngừng di chuyển, tạo nên các trận động đất và núi lửa.'
    }
  },
  {
    id: 'mars',
    name: 'Sao Hỏa',
    tagline: 'Hành tinh đỏ',
    description: 'Bề mặt đầy bụi sắt oxit tạo nên màu đỏ đặc trưng. Có ngọn núi lửa Olympus Mons cao nhất hệ mặt trời.',
    distance: '227.9M km',
    orbit: '687 ngày',
    gravity: '3.721 m/s²',
    temperature: '-65°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXus-VXxdqEvYHAeDYVK6L5_8hekAAoU1gfEU7Qk_1HJFe6pWxANbhXk1jdKdfI93SD1DymfV5gH1imKAbMG1cX83vkJNc3njvxIMoIvgCfVrbdwy2IdsBKpp5C7Q_87lVwf9CvSvOGtyQodBGaQlOKbdPA_nBYJX6r-MfPyUWiw04P6wgYX-RDgQ0G9iG1ajNGCylsFkPoLnzrb1uDFJhb_CagpCnueJFLyoRRuuGmhAJZ3AxCFJxA78gl0lLbI_abJde2AyKSo2s',
    color: '#ef4444',
    order: 'Hành tinh thứ 4',
    details: {
      overview: 'Sao Hỏa là hành tinh đất đá với bầu khí quyển mỏng. Nó có các đặc điểm bề mặt gợi nhớ đến các hố va chạm trên Mặt Trăng và các thung lũng, sa mạc, chỏm băng cực của Trái Đất.',
      structure: 'Giống như Trái Đất, Sao Hỏa đã trải qua quá trình phân hóa, tạo ra lõi kim loại đặc được bao phủ bởi các vật liệu ít đặc hơn. Lõi chủ yếu là sắt và niken.',
      surface: 'Bề mặt Sao Hỏa có màu đỏ do sắt oxit (rỉ sét). Nó sở hữu hẻm núi Valles Marineris khổng lồ và ngọn núi lửa Olympus Mons cao gấp 3 lần đỉnh Everest.'
    }
  },
  {
    id: 'saturn',
    name: 'Sao Thổ',
    tagline: 'Chúa tể của nhẫn',
    description: 'Nổi tiếng với hệ thống vành đai phức tạp và lộng lẫy nhất. Là hành tinh khí khổng lồ thứ hai.',
    distance: '1.4 tỷ km',
    orbit: '29.5 năm',
    gravity: '10.44 m/s²',
    temperature: '-138°C',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8SmH_2ydkED0gRwKpJjFW0vo6kzObL0om4dszsc4-5IRF5SdR3BUGun0z8UKF7b7qQi3nQTLPIfHqNbgrwHU1tibpwRb74gnkLiq5oN6QvuVAQCjqEiPxW6dwE0NM_IWhOlcbPpNsGXcDdX0zzDq7v-b4b6RDqr8d7f9BRr5oC7EjZHtmnCg-oWhFSwaIDzCdDeOv4i757iLjOtX5j4QrGO9umUuToxCncN9rwzuqpG2SU2GEJMrcZejxcKjCcnns6GzDoZyHYGB',
    color: '#eab308',
    order: 'Hành tinh thứ 6',
    details: {
      overview: 'Sao Thổ là hành tinh lớn thứ hai trong Hệ Mặt Trời. Nó là một hành tinh khí khổng lồ với bán kính trung bình gấp khoảng 9 lần Trái Đất.',
      structure: 'Sao Thổ chủ yếu gồm hydro và heli. Nó có lõi sắt-niken và đá, được bao quanh bởi hydro kim loại lỏng và một lớp hydro phân tử bên ngoài.',
      surface: 'Là hành tinh khí, Sao Thổ không có bề mặt rắn thực sự. Bầu khí quyển bên trên có các dải mây vàng và xanh do tinh thể amoniac.'
    }
  }
  ,
  {
    id: 'mercury',
    name: 'Sao Thủy',
    tagline: 'Hành tinh nhỏ nhất',
    description: 'Sao Thủy là hành tinh gần Mặt Trời nhất, có bề mặt đá và nhiều hố va chạm do thiếu bầu khí quyển bảo vệ.',
    distance: '57.9M km',
    orbit: '88 ngày',
    gravity: '3.7 m/s²',
    temperature: '167°C (ban ngày)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
    color: '#9ca3af',
    order: 'Hành tinh thứ 1',
    details: {
      overview: 'Sao Thủy là hành tinh nhỏ và đặc, có bề mặt giống Mặt Trăng với các hố va chạm rộng lớn và nhiệt độ dao động rất lớn giữa ngày và đêm.',
      structure: 'Gồm lõi sắt lớn, manti và vỏ đá, lõi chiếm tỷ lệ lớn so với kích thước hành tinh.',
      surface: 'Bề mặt có nhiều hố va chạm, đồng bằng và vết nứt do co lại khi nguội.'
    }
  },
  {
    id: 'venus',
    name: 'Sao Kim',
    tagline: 'Hành tinh rực rỡ',
    description: 'Sao Kim có bầu khí quyển dày đặc, nhiệt độ bề mặt rất cao và hiệu ứng nhà kính mạnh mẽ.',
    distance: '108.2M km',
    orbit: '225 ngày',
    gravity: '8.87 m/s²',
    temperature: '462°C',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
    color: '#f97316',
    order: 'Hành tinh thứ 2',
    details: {
      overview: 'Sao Kim là hành tinh có kích thước tương tự Trái Đất nhưng bầu khí quyển dày đặc khiến nó trở nên cực kỳ nóng và khắc nghiệt.',
      structure: 'Có lõi kim loại và lớp vỏ đá; bầu khí quyển chủ yếu là CO₂ với mây axit sunfuric.',
      surface: 'Bề mặt núi lửa, đồng bằng bazan và ít bằng chứng về sự phong hóa như trên Trái Đất.'
    }
  },
  {
    id: 'jupiter',
    name: 'Sao Mộc',
    tagline: "Người khổng lồ khí",
    description: 'Sao Mộc là hành tinh lớn nhất trong Hệ Mặt Trời với lực hấp dẫn mạnh và nhiều vệ tinh lớn.',
    distance: '778.5M km',
    orbit: '11.86 năm',
    gravity: '24.79 m/s²',
    temperature: '-108°C',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
    color: '#f59e0b',
    order: 'Hành tinh thứ 5',
    details: {
      overview: 'Sao Mộc là một hành tinh khí khổng lồ, nổi bật với Vết Đỏ Lớn — một vùng bão khổng lồ tồn tại hàng trăm năm.',
      structure: 'Chủ yếu hydrogen và helium, có lõi kim loại đá lớn, và lớp hydrogen kim loại ở sâu bên trong.',
      surface: 'Không có bề mặt rắn; bầu khí quyển có các dải mây đầy màu sắc và các cơn bão mạnh.'
    }
  },
  {
    id: 'uranus',
    name: 'Sao Thiên Vương',
    tagline: 'Hành tinh nghiêng',
    description: 'Sao Thiên Vương có trục quay nghiêng mạnh, tạo nên các mùa kỳ lạ và bầu khí quyển băng.',
    distance: '2.9 tỷ km',
    orbit: '84 năm',
    gravity: '8.69 m/s²',
    temperature: '-195°C',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
    color: '#60a5fa',
    order: 'Hành tinh thứ 7',
    details: {
      overview: 'Sao Thiên Vương là một hành tinh băng khổng lồ với trục nghiêng gần như nằm ngang so với quỹ đạo của nó.',
      structure: 'Gồm lõi đá, lớp nước-amoniac-methane và bầu khí quyển hydrogen-helium pha loãng.',
      surface: 'Không có bề mặt rắn; có các đám mây và dải băng trong bầu khí quyển.'
    }
  },
  {
    id: 'neptune',
    name: 'Sao Hải Vương',
    tagline: 'Gió nhanh nhất',
    description: 'Sao Hải Vương có gió mạnh nhất trong hệ mặt trời và màu xanh đậm đặc trưng.',
    distance: '4.5 tỷ km',
    orbit: '164.8 năm',
    gravity: '11.15 m/s²',
    temperature: '-200°C',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg',
    color: '#2563eb',
    order: 'Hành tinh thứ 8',
    details: {
      overview: 'Sao Hải Vương là hành tinh xa nhất trong hệ chính thống, nổi bật với màu xanh và những cơn gió mạnh mẽ.',
      structure: 'Gồm lõi đá, lớp băng và bầu khí quyển hydrogen-helium với methane gây màu xanh.',
      surface: 'Không có bề mặt rắn; bầu khí quyển chứa các đám mây và dải bão.'
    }
  }
];

export const SIM_OBJECTS: SimulationObject[] = [
  { id: 'apple', name: 'Quả Táo', icon: 'apple' },
  { id: 'feather', name: 'Lông Vũ', icon: 'feather' },
  { id: 'astronaut', name: 'Phi Hành Gia', icon: 'user' }
];

export const ENVIRONMENTS: Environment[] = [
  { id: 'earth', name: 'Trái Đất', gravity: 9.8, color: '#13c8ec' },
  { id: 'moon', name: 'Mặt Trăng', gravity: 1.6, color: '#94a3b8' },
  { id: 'jupiter', name: 'Sao Mộc', gravity: 24.8, color: '#f59e0b' }
];
