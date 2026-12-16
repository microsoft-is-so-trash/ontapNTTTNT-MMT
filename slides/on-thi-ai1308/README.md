# Web ôn thi AI1308

- Chạy local đầy đủ (có sandbox chấm code): `docker compose up -d --build`, mở http://localhost:8000.
- Deploy lên Vercel: xem `DEPLOY_VERCEL.md`.
- Dữ liệu: `web/data/` (609 câu, 18 bài code, 5 đề; điểm thi thử = 60% trắc nghiệm + 40% code). Sinh lại: `python3 tools/build_bank.py && python3 tools/build_exams.py`. Kiểm tra: `python3 tools/check_static.py`.
- Kiểm tra bộ chấm: `docker compose run --rm -e PYTHONPATH=/app -v "$PWD/tools:/tools:ro" -w /app web python /tools/test_tasks.py /web/data/tasks.json`

Lưu ý: backend local mount `/var/run/docker.sock` để tạo sandbox và chỉ mở ở 127.0.0.1. Bản Vercel không có backend.
