// Ảnh bài Hướng nghiệp (Wikimedia Commons). Ghi công theo giấy phép của từng ảnh.
export const hnImages = {
  'sinh-vien-thuc-hanh-dien': { file: 'hn-sinh-vien-thuc-hanh-dien.webp', credit: "Ảnh: Dbuudehradun, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Electrical_Engineering_students_at_Lab.jpg" },
  'day-chuyen-lap-rap': { file: 'hn-day-chuyen-lap-rap.webp', credit: "Ảnh: Steve Jurvetson, CC BY 2.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Tesla_Motors_Assembly_Line_(6858583426).jpg" },
  'han-ong-ngoai-troi': { file: 'hn-han-ong-ngoai-troi.webp', credit: "Ảnh: Newfoundlandguy, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Welding_pipe.jpg" },
  'tho-dien-lam-viec': { file: 'hn-tho-dien-lam-viec.webp', credit: "Ảnh: editor B (Flickr), CC BY 2.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Electrician_Working.jpg" },
  'tho-han-tren-khung-thep': { file: 'hn-tho-han-tren-khung-thep.webp', credit: "Ảnh: FBenjr123, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Baliwagenyo_welder_with_green_hard_hat_working_atop_a_petrol_station_metal_structure_01.jpg" },
  'may-cnc-van-hanh': { file: 'hn-may-cnc-van-hanh.webp', credit: "Ảnh: Elma Verhouden, Public domain, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:CNC_machine.jpg" },
  'tho-dien-lap-cong-to': { file: 'hn-tho-dien-lap-cong-to.webp', credit: "Ảnh: Jeromi Mikhael, CC0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Electricians_fixing_electricity_meter_5.jpg" },
  'dong-ho-van-nang': { file: 'hn-dong-ho-van-nang.webp', credit: "Ảnh: K.Venkataramana, CC0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Digital_Multimeter_(To_measure_Voltage,_Current_and_Resistance).jpg" },
  'tu-dien-xuong': { file: 'hn-tu-dien-xuong.webp', credit: "Ảnh: W.carter, Public domain, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Distribution_board_and_wall_in_workshop.jpg" },
  'sua-quat-dien': { file: 'hn-sua-quat-dien.webp', credit: "Ảnh: Kwamitsey, CC BY 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Electrician_repairing_a_fun_3.jpg" },
  'may-tien': { file: 'hn-may-tien.webp', credit: "Ảnh: Andrew Magill, CC BY 2.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Lathe_in_action.jpg" },
  'may-phay-cnc': { file: 'hn-may-phay-cnc.webp', credit: "Ảnh: Impressionmanufacturer, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:CNC_milling_machine.jpg" },
  'tho-may-tien-phanh': { file: 'hn-tho-may-tien-phanh.webp', credit: "Ảnh: Amuzujoe, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Lathe_machine_6.jpg" },
  'han-mig': { file: 'hn-han-mig.webp', credit: "Ảnh: Prowelder87, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Mig_Welding_Overhead.jpg" },
  'han-que': { file: 'hn-han-que.webp', credit: "Ảnh: Prowelder87, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Shielded_Metal_Arc_Welding_.jpg" },
  'xuong-sua-o-to': { file: 'hn-xuong-sua-o-to.webp', credit: "Ảnh: Martin Vorel, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Car_repair_shop.jpg" },
  'sua-dong-co-o-to': { file: 'hn-sua-dong-co-o-to.webp', credit: "Ảnh: Shixart1985, CC BY 2.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Car_engine_maintenance_involves_a_mechanic_inspecting_and_adjusting_parts_under_the_hood.jpg" },
  'tho-sua-o-to': { file: 'hn-tho-sua-o-to.webp', credit: "Ảnh: Azorbli, CC BY-SA 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Auto_mechanic_02.jpg" },
  'do-ap-suat-may-lanh': { file: 'hn-do-ap-suat-may-lanh.webp', credit: "Ảnh: Airman 1st Class Derrick Bole, U.S. Air Force, Public domain, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:379th_ECES_HVAC_technicians_combat_rising_temperatures_(8502255).jpg" },
  'dan-nong-dieu-hoa': { file: 'hn-dan-nong-dieu-hoa.webp', credit: "Ảnh: Tony Webster, CC BY 4.0, Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg" },
} as const
export type HnImage = keyof typeof hnImages
