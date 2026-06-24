import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';


const CALENDAR_URL =
  import.meta.env.VITE_GOOGLE_CALENDAR_EMBED_URL as string | undefined;

export default function CalendarPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  let calendarSrc = CALENDAR_URL;
  if (calendarSrc && isMobile) {
    try {
      const urlObj = new URL(calendarSrc);
      urlObj.searchParams.set('mode', 'AGENDA');
      calendarSrc = urlObj.toString();
    } catch (e) {
      if (calendarSrc.includes('mode=')) {
        calendarSrc = calendarSrc.replace(/mode=[A-Z]+/i, 'mode=AGENDA');
      } else {
        calendarSrc += (calendarSrc.includes('?') ? '&' : '?') + 'mode=AGENDA';
      }
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          px: { xs: 2, md: 4 },
          py: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          boxShadow: 4,
        }}
      >
        <CalendarMonthIcon sx={{ fontSize: 32 }} />
        <Box>
          <Typography variant="h6" fontWeight={600} lineHeight={1.2}>
            Lịch của Cevin
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.85 }}>
            Google Calendar
          </Typography>
        </Box>
      </Box>

      {/* Calendar container */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          p: { xs: 1.5, sm: 2, md: 3 },
        }}
      >
        <Paper
          elevation={3}
          sx={{
            flex: 1,
            borderRadius: 2,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            minHeight: { xs: 520, sm: 620, md: 720 },
          }}
        >
          {calendarSrc ? (
            <Box
              component="iframe"
              src={calendarSrc}
              sx={{
                width: '100%',
                flex: 1,
                border: 'none',
                display: 'block',
                minHeight: { xs: 520, sm: 620, md: 720 },
              }}
              title="Google Calendar"
              allowFullScreen
            />
          ) : (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 4,
              }}
            >
              <Typography color="text.secondary" textAlign="center">
                Chưa cấu hình URL lịch. Vui lòng thêm{' '}
                <Box component="code" sx={{ fontFamily: 'monospace', bgcolor: 'action.hover', px: 0.5, borderRadius: 0.5 }}>
                  VITE_GOOGLE_CALENDAR_EMBED_URL
                </Box>{' '}
                vào file <Box component="code" sx={{ fontFamily: 'monospace', bgcolor: 'action.hover', px: 0.5, borderRadius: 0.5 }}>.env</Box>.
              </Typography>
            </Box>
          )}
        </Paper>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ mt: 1.5, textAlign: 'center', display: 'block' }}
        >
        </Typography>
      </Box>
    </Box>
  );
}
