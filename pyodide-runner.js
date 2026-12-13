(function () {
  const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";

  let pyodideInstance = null;
  let initPromise = null;
  let numpyLoaded = false;
  let runInFlight = false;

  function setStatus(state, text) {
    const pill = document.getElementById("pyodide-pill");
    const label = document.getElementById("pyodide-pill-text");
    if (!pill || !label) return;
    pill.className = `engine-pill engine-${state}`;
    label.textContent = text;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () =>
        reject(new Error("تعذّر تحميل محرك Python (تأكد من الاتصال بالإنترنت)."));
      document.head.appendChild(script);
    });
  }

  async function ensurePyodide(needsNumpy) {
    if (!pyodideInstance) {
      if (!initPromise) {
        setStatus("loading", "جاري تحميل محرك Python...");
        initPromise = (async () => {
          await loadScript(PYODIDE_CDN);
          const py = await window.loadPyodide();
          pyodideInstance = py;
          setStatus("ready", "محرك Python جاهز");
          return py;
        })().catch((err) => {
          initPromise = null;
          setStatus("error", "تعذّر تحميل محرك Python");
          throw err;
        });
      }
      await initPromise;
    }

    if (needsNumpy && !numpyLoaded) {
      setStatus("loading", "جاري تحميل مكتبة NumPy...");
      try {
        await pyodideInstance.loadPackage("numpy");
        numpyLoaded = true;
        setStatus("ready", "Python + NumPy جاهز");
      } catch (err) {
        setStatus("error", "تعذّر تحميل مكتبة NumPy");
        throw new Error("تعذّر تحميل مكتبة NumPy. تأكد من الاتصال بالإنترنت وحاول تاني.");
      }
    }

    return pyodideInstance;
  }

  async function runPython(userCode, options = {}) {
    const { needsNumpy = false, checkCode = null } = options;

    if (typeof userCode !== "string" || userCode.trim().length === 0) {
      return {
        ok: false,
        stdout: "",
        error: "اكتب كود Python الأول قبل ما تضغط تشغيل.",
        checkPassed: false,
        checkMessage: ""
      };
    }

    if (runInFlight) {
      return {
        ok: false,
        stdout: "",
        error: "في كود شغال حالياً، استنى ثانية وجرب تاني.",
        checkPassed: false,
        checkMessage: ""
      };
    }

    runInFlight = true;
    const shouldLoadNumpy = needsNumpy || /\bnumpy\b/.test(userCode);

    try {
      const py = await ensurePyodide(shouldLoadNumpy);

      py.globals.set("__user_code__", userCode);
      py.globals.set("__check_code__", checkCode || "");

      const harness = `
import io, contextlib, traceback, json

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_ns = {}
_result = {
    "ok": True,
    "stdout": "",
    "error": "",
    "checkPassed": False,
    "checkMessage": ""
}

try:
    with contextlib.redirect_stdout(_stdout_buf), contextlib.redirect_stderr(_stderr_buf):
        exec(__user_code__, _ns)
except Exception as _e:
    _result["ok"] = False
    _result["error"] = f"{type(_e).__name__}: {_e}"

_result["stdout"] = _stdout_buf.getvalue()
if _stderr_buf.getvalue() and not _result["error"]:
    _result["error"] = _stderr_buf.getvalue()

if _result["ok"] and __check_code__.strip():
    _ns["__captured_stdout__"] = _result["stdout"]
    try:
        exec(__check_code__, _ns)
        _result["checkPassed"] = True
        _result["checkMessage"] = "ممتاز! الكود بتاعك صح 100% وعدّى كل الاختبارات."
    except AssertionError as _ae:
        _result["checkPassed"] = False
        _result["checkMessage"] = str(_ae) if str(_ae) else "الناتج مش مطابق للمطلوب، راجع الكود وحاول تاني."
    except Exception as _ce:
        _result["checkPassed"] = False
        _result["checkMessage"] = f"حصل خطأ أثناء التحقق: {type(_ce).__name__}: {_ce}"

json.dumps(_result)
`;

      const rawJson = await py.runPythonAsync(harness);
      const parsed = JSON.parse(rawJson);
      return parsed;
    } catch (err) {
      return {
        ok: false,
        stdout: "",
        error: err instanceof Error ? err.message : "حصل خطأ غير متوقع أثناء التشغيل.",
        checkPassed: false,
        checkMessage: ""
      };
    } finally {
      runInFlight = false;
    }
  }

  window.PyodideRunner = {
    runPython
  };
})();
